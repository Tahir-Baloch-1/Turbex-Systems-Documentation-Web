export default function About() {
  return (
    <main className="public-main about-page">
      <section className="about-profile">
        <img className="about-photo" src="/AboutImages/Tahir.jpeg" alt="Tahir Ali" />
        <div className="about-profile-meta">
          <h1>Tahir Ali</h1>
          <h2>FullStack Developer</h2>
        </div>
      </section>
      <section className="about-content">
        <p className="eyebrow">About the Project</p>
        <h2>Making Turbex easier to understand, explore, and build with</h2>
        <p>We created the Turbex documentation experience to turn technical concepts into clear, practical learning material. The goal is to reduce friction for developers, present examples in an organized way, and help people move from understanding syntax to applying it with confidence.</p>
        <p>This project combines a focused documentation experience with a modern developer ecosystem. Alongside Turbex, the Turbex Icons Extension helps developers recognize almost every common project file and language at a glance inside Visual Studio Code.</p>
        <div className="about-values">
          <div><strong>Our purpose</strong><span>Make Turbex approachable and useful for developers at every stage.</span></div>
          <div><strong>Developer experience</strong><span>Keep learning, navigation, and code examples clear and consistent.</span></div>
          <div><strong>Ecosystem</strong><span>Support better project recognition through the Turbex Icons Extension.</span></div>
        </div>
        <div className="about-actions">
          <a className="cta" href="/docs">View Documentation</a>
          <a className="secondary-button" href="/">Back to Home</a>
        </div>
      </section>
    </main>
  );
}
