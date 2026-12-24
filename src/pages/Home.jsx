import Hero from '../Hero.jsx';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="public-main home-page">
      <Hero start="/docs" />
      <section className="home-section">
        <p className="eyebrow">Built for clarity</p>
        <h2>Documentation that feels as simple as the code</h2>
        <p className="section-lead">Explore Turbex concepts with organized guides, practical examples, syntax references, and approachable explanations.</p>
        <div className="value-grid">
          <article><span>01</span><h3>Learn faster</h3><p>Focused topics and examples help you understand Turbex without unnecessary complexity.</p></article>
          <article><span>02</span><h3>Build with confidence</h3><p>Find patterns and explanations designed for real frontend workflows.</p></article>
          <article><span>03</span><h3>Stay organized</h3><p>Navigation, search, reading progress, and clean page structure keep knowledge easy to find.</p></article>
        </div>
      </section>
      <section className="ecosystem-banner">
        <div>
          <p className="eyebrow">Turbex Icons Extension</p>
          <h2>Make almost every file recognizable at a glance</h2>
          <p>Icons are available for a wide range of common file types in the Turbex Icons Extension. Bring clearer visual navigation to VS Code with a consistent icon experience.</p>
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
          <p className="eyebrow">Continue exploring</p>
          <h2>Ready to explore Turbex?</h2>
        </div>
        <Link className="cta" to="/docs">Open Documentation</Link>
      </section>
    </main>
  );
}
