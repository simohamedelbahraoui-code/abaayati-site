const instagramUrl =
  'https://www.instagram.com/abaayati.collection?igsh=MWpjOHB1MWR1c2Jvdw%3D%3D&utm_source=qr';

const collections = [
  {
    title: 'Signature Royale',
    text: 'Des abayas fluides aux détails délicats, pensées pour une allure noble, féminine et précieuse.'
  },
  {
    title: 'Perle Moderne',
    text: 'Une vision contemporaine de l’élégance, entre douceur des lignes et finitions sophistiquées.'
  },
  {
    title: 'Soirée Impériale',
    text: 'Des pièces d’exception pour les occasions spéciales, avec une présence chic et inoubliable.'
  }
];

const pillars = [
  {
    title: 'Féminité assumée',
    text: 'Chaque création sublime la grâce féminine avec douceur, élégance et raffinement.'
  },
  {
    title: 'Détails précieux',
    text: 'Textures fluides, coupes impeccables et finitions soignées pour une allure haut de gamme.'
  },
  {
    title: 'Univers luxueux',
    text: 'ABAAYATI Collection incarne une identité mode inspirée, moderne et profondément élégante.'
  }
];

export default function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#top" aria-label="ABAAYATI accueil">
            <span className="brand-title">ABAAYATI</span>
            <span className="brand-subtitle">Collection Élégence</span>
          </a>

          <nav className="nav-links" aria-label="Navigation principale">
            <a href="#collection">Collections</a>
            <a href="#launch">Lancement</a>
            <a href="#about">Maison</a>
            <a href="#contact">Contact</a>
          </nav>

          <a className="nav-button" href={instagramUrl} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">Maison d’abayas élégantes</div>
              <h1>L’élégance féminine, signée ABAAYATI.</h1>
              <p>
                ABAAYATI Collection Élégence révèle un univers chic et raffiné, inspiré par le luxe
                discret et la beauté des détails.
              </p>
              <div className="hero-actions">
                <a className="primary-button" href="#launch">
                  Découvrir
                </a>
                <a className="secondary-button" href={instagramUrl} target="_blank" rel="noreferrer">
                  Voir Instagram
                </a>
              </div>
            </div>

            <div className="hero-cards">
              <div className="visual-card">
                <div className="visual-card-inner logo-box">
                  <img src="/logo.png" alt="Logo ABAAYATI Collection Élégence" className="logo-image" />
                </div>
                <p className="card-label">Identité visuelle</p>
                <h3>Logo raffiné et univers premium</h3>
              </div>

              <div className="visual-card">
                <div className="visual-card-inner handle-box">
                  <p className="handle-label">Instagram officiel</p>
                  <p className="handle-name">@abaayati.collection</p>
                </div>
                <p className="card-label">Présence digitale</p>
                <h3>La marque existe déjà sur Instagram</h3>
              </div>
            </div>
          </div>
        </section>

        <section id="collection" className="section-block">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="section-kicker">Collections</p>
                <h2>Un vestiaire féminin et luxueux</h2>
              </div>
              <p>
                Des créations pensées pour offrir une présence élégante, une silhouette fluide et une
                signature visuelle délicate.
              </p>
            </div>

            <div className="card-grid three-cols">
              {collections.map((item) => (
                <article className="info-card" key={item.title}>
                  <div className="sparkle-dot" aria-hidden="true" />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="launch" className="section-block launch-section">
          <div className="container launch-card">
            <div>
              <p className="section-kicker">Bientôt en ligne</p>
              <h2>La collection arrive très bientôt</h2>
              <p>
                Les produits ne sont pas encore ajoutés, mais l’univers de la marque est prêt. En
                attendant le lancement officiel de la boutique, découvrez ABAAYATI Collection sur
                Instagram et suivez les nouveautés, les inspirations et les prochaines pièces.
              </p>
              <a className="primary-button" href={instagramUrl} target="_blank" rel="noreferrer">
                Visiter Instagram
              </a>
            </div>

            <div className="launch-logo-panel">
              <img src="/logo.png" alt="Logo ABAAYATI" className="launch-logo" />
              <p>
                Logo et identité visuelle intégrés. La vitrine est prête à recevoir les futures pièces
                de la marque.
              </p>
            </div>
          </div>
        </section>

        <section id="about" className="section-block about-section">
          <div className="container about-grid">
            <div>
              <p className="section-kicker">Maison ABAAYATI</p>
              <h2>Une identité pensée pour la femme élégante, douce et inoubliable.</h2>
              <p className="about-copy">
                ABAAYATI Collection imagine une mode où le luxe s’exprime avec subtilité. Chaque pièce
                raconte une féminité délicate, moderne et assumée, dans un univers inspiré par la
                beauté des matières, la finesse des coupes et l’émotion du détail.
              </p>
            </div>

            <div className="card-grid one-col">
              {pillars.map((item) => (
                <article className="info-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-block newsletter-section">
          <div className="container newsletter-card">
            <div>
              <p className="section-kicker">Liste privée</p>
              <h2>Recevez les nouveautés les plus désirables en avant-première.</h2>
              <p>
                Rejoignez l’univers ABAAYATI Collection pour découvrir nos lancements, inspirations et
                prochaines pièces.
              </p>
            </div>

            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="email">Adresse e-mail</label>
              <input id="email" type="email" placeholder="votre@email.com" />
              <button type="submit" className="primary-button full-width">
                Rejoindre la liste privée
              </button>
              <small>Une expérience élégante, sans excès.</small>
            </form>
          </div>
        </section>
      </main>

      <footer id="contact" className="site-footer">
        <div className="container footer-grid">
          <div>
            <p className="brand-title footer-brand">ABAAYATI</p>
            <p className="brand-subtitle">Collection Élégence</p>
            <p className="footer-copy">
              Une maison d’abayas qui célèbre la féminité, la grâce et l’élégance raffinée.
            </p>
          </div>

          <div>
            <h3>Navigation</h3>
            <div className="footer-links">
              <a href="#collection">Collections</a>
              <a href="#launch">Lancement</a>
              <a href="#about">Maison</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          <div>
            <h3>Contact</h3>
            <div className="footer-links">
              <a href={instagramUrl} target="_blank" rel="noreferrer">
                @abaayati.collection
              </a>
              <a href="mailto:contact@abaayati.com">contact@abaayati.com</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
