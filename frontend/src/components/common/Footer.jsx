function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__grid">
          <div className="footer__brand">
            <img src="/uniquebarservcelogo.jpg" alt="Unique Bar Service" style={{ width: '150px', marginBottom: '1rem', borderRadius: '8px' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', color: 'var(--primary-teal)' }}>
              Unique Bar Service
            </h3>
            <p className="footer__brand-text">
              Premium mobile bar service in Goa. Bringing curated cocktails, Goan specials and full bar setups to weddings, corporate events and villa parties.
            </p>
            <div className="footer__social">
              <a href="https://wa.me/918275054563" target="_blank" rel="noreferrer" className="footer__social-link">
                📱
              </a>
              <a href="mailto:info@uniquebar.goa" className="footer__social-link">
                ✉️
              </a>
              <a href="tel:+918275054563" className="footer__social-link">
                📞
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer__section-title">Quick Links</h4>
            <ul className="footer__links">
              <li><a href="/" className="footer__link">Home</a></li>
              <li><a href="/our-story" className="footer__link">Our Story</a></li>
              <li><a href="/gallery" className="footer__link">Gallery</a></li>
              <li><a href="/#contact" className="footer__link">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer__section-title">Contact</h4>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">📞</span>
              <a href="tel:+918275054563" className="footer__link">+91 8275054563</a>
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">✉️</span>
              <a href="mailto:info@uniquebar.goa" className="footer__link">info@uniquebar.goa</a>
            </div>
            <div className="footer__contact-item">
              <span className="footer__contact-icon">📍</span>
              <span style={{ color: 'var(--text-secondary)' }}>Goa, India</span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {year} Unique Bar Service · Goa · All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
