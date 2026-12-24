import LanguageSwitch from '../components/LanguageSwitch.jsx';
import { useLanguage } from '../language.js';

export default function About() {
  const [language, setLanguage] = useLanguage();
  const romanUrdu = language === 'roman-urdu';
  const copy = romanUrdu ? {
    eyebrow: 'Project ke baare mein',
    title: 'Turbex ko samajhna, explore karna aur uske saath build karna aasaan banana',
    purpose: 'Turbex documentation experience technical concepts ko clear aur practical learning material mein badalne ke liye banaya gaya hai. Maqsad developers ke liye rukawat kam karna, examples ko organized rakhna aur syntax samajhne se confidently apply karne tak ka safar aasaan banana hai.',
    ecosystem: 'Yeh project focused documentation experience ko modern developer ecosystem ke saath combine karta hai. Turbex ke saath, Turbex Icons Extension developers ko Visual Studio Code mein almost har common project file aur language ko ek nazar mein pehchanne mein madad deta hai.',
    values: [
      ['Hamara maqsad', 'Har level ke developers ke liye Turbex ko accessible aur useful banana.'],
      ['Developer experience', 'Learning, navigation aur code examples ko clear aur consistent rakhna.'],
      ['Ecosystem', 'Turbex Icons Extension ke through project recognition ko behtar banana.'],
    ],
    docs: 'Documentation dekhein',
    home: 'Home par waapis',
  } : {
    eyebrow: 'About the Project',
    title: 'Making Turbex easier to understand, explore, and build with',
    purpose: 'We created the Turbex documentation experience to turn technical concepts into clear, practical learning material. The goal is to reduce friction for developers, present examples in an organized way, and help people move from understanding syntax to applying it with confidence.',
    ecosystem: 'This project combines a focused documentation experience with a modern developer ecosystem. Alongside Turbex, the Turbex Icons Extension helps developers recognize almost every common project file and language at a glance inside Visual Studio Code.',
    values: [
      ['Our purpose', 'Make Turbex approachable and useful for developers at every stage.'],
      ['Developer experience', 'Keep learning, navigation, and code examples clear and consistent.'],
      ['Ecosystem', 'Support better project recognition through the Turbex Icons Extension.'],
    ],
    docs: 'View Documentation',
    home: 'Back to Home',
  };
  return (
    <main className="public-main about-page">
      <LanguageSwitch language={language} setLanguage={setLanguage} />
      <section className="about-profile">
        <img className="about-photo" src="/AboutImages/Tahir.jpeg" alt="Tahir Ali" />
        <div className="about-profile-meta">
          <h1>Tahir Ali</h1>
          <h2>FullStack Developer</h2>
        </div>
      </section>
      <section className="about-content">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h2>{copy.title}</h2>
        <p>{copy.purpose}</p>
        <p>{copy.ecosystem}</p>
        <div className="about-values">
          {copy.values.map(([title, text]) => <div key={title}><strong>{title}</strong><span>{text}</span></div>)}
        </div>
        <div className="about-actions">
          <a className="cta" href="/docs">{copy.docs}</a>
          <a className="secondary-button" href="/">{copy.home}</a>
        </div>
      </section>
    </main>
  );
}
