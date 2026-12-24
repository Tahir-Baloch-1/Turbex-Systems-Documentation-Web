import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { account, databases, databaseId, profileCollectionId, ID, isAppwriteConfigured } from '../config/appwrite.js';

export default function Auth({ refreshUser }) {
  const [mode, setMode] = useState('login');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = async event => {
    event.preventDefault();
    setError('');
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email'));
    const password = String(form.get('password'));
    const phone = String(form.get('phone') || '').trim();
    try {
      if (!isAppwriteConfigured || !account) throw new Error('Appwrite keys are not configured yet.');
      if (mode === 'signup') {
        await account.create({ userId: ID.unique(), email, password, name: String(form.get('name')) });
      }
      await account.createEmailPasswordSession({ email, password });
      const user = await account.get();
      if (mode === 'signup' && phone) await account.updatePhone({ phone, password });
      if (mode === 'signup' && databases && databaseId && profileCollectionId) {
        await databases.createDocument({
          databaseId,
          collectionId: profileCollectionId,
          documentId: user.$id,
          data: { name: String(form.get('name')), email, phone },
        });
      }
      await refreshUser();
      navigate('/docs', { replace: true });
    } catch (err) {
      if (err?.message === 'Failed to fetch' || err?.name === 'TypeError') {
        setError('Cannot reach Appwrite from this browser. Add this app as a Web platform in Appwrite (Settings > Platforms), for example http://localhost:5173, and add the same hostname for your deployed domain.');
      } else {
        setError(err.message || 'Authentication failed.');
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="public-main auth-page">
      <form className="auth-card" onSubmit={submit}>
        <p className="eyebrow">Turbex Account</p>
        <h1>{mode === 'login' ? 'Welcome back' : 'Create account'}</h1>
        {mode === 'signup' && <label>Name<input name="name" required /></label>}
        <label>Email<input name="email" type="email" required /></label>
        {mode === 'signup' && <label>Phone<input name="phone" type="tel" placeholder="+923001234567" required /></label>}
        <label>Password<input name="password" type="password" minLength="8" required /></label>
        {error && <p className="form-error">{error}</p>}
        <button className="cta" disabled={busy}>{busy ? 'Please wait...' : mode === 'login' ? 'Login' : 'Sign up'}</button>
        <button type="button" className="text-button" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
          {mode === 'login' ? 'Need an account? Sign up' : 'Already have an account? Login'}
        </button>
      </form>
    </main>
  );
}
