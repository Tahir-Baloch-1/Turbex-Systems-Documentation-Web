import Hero from '../Hero.jsx';
import { Link } from 'react-router-dom';
import LanguageSwitch from '../components/LanguageSwitch.jsx';
import { useLanguage } from '../language.js';

export default function Home() {
  const [language, setLanguage] = useLanguage();
  const romanUrdu = language === 'roman-urdu';
  const copy = romanUrdu ? {
    sectionLabel: 'Saaf learning ke liye',
    title: 'Aisi documentation jo code jitni hi simple lage',
    lead: 'Turbex concepts ko organized guides, practical examples, syntax references aur aasaan explanations ke saath explore karein.',
    cards: [
      ['01', 'Jaldi seekhein', 'Focused topics aur examples Turbex ko behtareen tarah samajhne mein madad dete hain.'],
      ['02', 'Confident build karein', 'Real frontend workflows ke liye practical patterns aur explanations paein.'],
      ['03', 'Organized rahein', 'Navigation, search, reading progress aur clean page structure knowledge ko aasaan banate hain.'],
    ],
    eyebrow: 'Turbex Icons Extension',
    iconTitle: 'Har file ko ek nazar mein pehchanein',
    iconText: 'Turbex Icons Extension mein common file types ke liye icons available hain. VS Code mein consistent icon experience ke saath project navigation ko clear banayein.',
    continue: 'Mazeed explore karein',
    ctaTitle: 'Turbex explore karne ke liye ready hain?',
    cta: 'Documentation kholein',
  } : {
    sectionLabel: 'Built for clarity',
    title: 'Documentation that feels as simple as the code',
    lead: 'Explore Turbex concepts with organized guides, practical examples, syntax references, and approachable explanations.',
    cards: [
      ['01', 'Learn faster', 'Focused topics and examples help you understand Turbex without unnecessary complexity.'],
      ['02', 'Build with confidence', 'Find patterns and explanations designed for real frontend workflows.'],
      ['03', 'Stay organized', 'Navigation, search, reading progress, and clean page structure keep knowledge easy to find.'],
    ],
    eyebrow: 'Turbex Icons Extension',
    iconTitle: 'Make almost every file recognizable at a glance',
    iconText: 'Icons are available for a wide range of common file types in the Turbex Icons Extension. Bring clearer visual navigation to VS Code with a consistent icon experience.',
    continue: 'Continue exploring',
    ctaTitle: 'Ready to explore Turbex?',
    cta: 'Open Documentation',
  };
  return (
    <main className="public-main home-page">
      <LanguageSwitch language={language} setLanguage={setLanguage} />
      <Hero start="/docs" language={language} />
      <section className="home-section">
        <p className="eyebrow">{copy.sectionLabel}</p>
        <h2>{copy.title}</h2>
        <p className="section-lead">{copy.lead}</p>
        <div className="value-grid">
          {copy.cards.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>
      <section className="ecosystem-banner">
        <div>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2>{copy.iconTitle}</h2>
          <p>{copy.iconText}</p>
        </div>
        <div className="file-icon-demo" aria-label="Example file icons">
          <div><b>JS</b><span>app.jsx</span></div>
          <div><b>#</b><span>styles.css</span></div>
          <div><b>{'{ }'}</b><span>config.json</span></div>
          <div><b>MD</b><span>README.md</span></div>
        </div>
      </section>
      <section className="home-cta">
        <div>
          <p className="eyebrow">{copy.continue}</p>
          <h2>{copy.ctaTitle}</h2>
        </div>
        <Link className="cta" to="/docs">{copy.cta}</Link>
      </section>
    </main>
  );
}
