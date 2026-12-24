import { useEffect, useMemo, useRef, useState } from 'react';
import { marked } from 'marked';
import { pages } from './pages.js';
import { highlight } from './highlight.js';
import { typeCode } from './typing.js';
import Hero from './Hero.jsx';

marked.use({ renderer: { code: ({ text }) => `<pre><code>${highlight(text)}</code></pre>` } });

const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const current = () => Math.max(pages.findIndex(p => p.id === location.hash.slice(1)), 0);

export default function App() {
  const [index, setIndex] = useState(current);
  const [query, setQuery] = useState('');
  const [theme, setTheme] = useState(() => load('theme', 'dark'));
  const [read, setRead] = useState(() => load('read', []));
  const [menu, setMenu] = useState(false);
  const [toc, setToc] = useState([]);
  const article = useRef(null);
  const page = pages[index];
  const html = useMemo(() => ({ __html: marked.parse(page.md) }), [page]);

  useEffect(() => {
    const go = () => { setIndex(current()); setMenu(false); scrollTo(0, 0); };
    addEventListener('hashchange', go);
    return () => removeEventListener('hashchange', go);
  }, []);
  useEffect(() => { document.documentElement.dataset.theme = theme; save('theme', theme); }, [theme]);
  useEffect(() => {
    document.title = `Turbex ${page.title} — Complete Guide`;
    setRead(r => { const n = [...new Set([...r, page.id])]; save('read', n); return n; });
    const el = article.current;
    el.querySelectorAll('pre').forEach(pre => {
      if (pre.querySelector('button')) return;
      const text = pre.innerText;
      const b = document.createElement('button');
      b.textContent = 'Copy';
      b.onclick = () => navigator.clipboard.writeText(text)
        .then(() => { b.textContent = 'Copied'; }, () => { b.textContent = 'Copy nahi hua'; });
      pre.appendChild(b);
    });
    setToc([...el.querySelectorAll('h3, p > strong:only-child')].map((h, i) => {
      h.id = `h${i}`; return { el: h, text: h.textContent };
    }));
    return typeCode(el.querySelectorAll('pre code'));
  }, [page]);

  useEffect(() => {
    const key = e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); document.querySelector('header input').focus(); }
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);

  const q = query.toLowerCase();
  const found = pages.filter(p => (p.title + p.md).toLowerCase().includes(q));
  const groups = [...new Set(found.map(p => p.group))];
  const done = pages.filter(p => read.includes(p.id)).length;

  return (
    <>
      <header>
        <button className="menu" onClick={() => setMenu(!menu)} aria-label="Menu">☰</button>
        <a className="logo" href={`#${pages[0].id}`}><img src="/favicon/favicon-32x32.png" alt="" /><span>Turbex</span></a>
        <input type="search" placeholder="Search (Ctrl+K)" value={query}
          onChange={e => { setQuery(e.target.value); setMenu(true); }} />
        <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
      </header>
      <div className="layout">
        <nav className={menu ? 'open' : ''}>
          <progress max={pages.length} value={done} />
          <small>{done} / {pages.length} parh liye</small>
          {groups.map(g => {
            const items = found.filter(p => p.group === g);
            const link = p => <a key={p.id} href={`#${p.id}`} className={p.id === page.id ? 'active' : ''}>{p.title}</a>;
            // Ek page wale section ka naam do baar na dikhe
            if (items.length === 1 && items[0].title === g) return link(items[0]);
            return (
              <details key={g + q} open={Boolean(q) || g === page.group}>
                <summary>{g}</summary>
                {items.map(link)}
              </details>
            );
          })}
          {!found.length && <p>Kuch nahi mila. Doosra keyword likhein.</p>}
        </nav>
        <main>
          <small>Home &gt; {page.group}{page.title !== page.group && ` > ${page.title}`}</small>
          {index === 0 ? <Hero start={pages[1]?.id ?? pages[0].id} /> : <h1>{page.title}</h1>}
          <article ref={article} dangerouslySetInnerHTML={html} />
          <div className="pager">
            {index > 0 ? <a href={`#${pages[index - 1].id}`}>Previous: {pages[index - 1].title}</a> : <span />}
            {index < pages.length - 1 && <a href={`#${pages[index + 1].id}`}>Next: {pages[index + 1].title}</a>}
          </div>
        </main>
        <aside>
          {toc.map(t => <button key={t.el.id} onClick={() => t.el.scrollIntoView({ behavior: 'smooth' })}>{t.text}</button>)}
        </aside>
      </div>
    </>
  );
}
