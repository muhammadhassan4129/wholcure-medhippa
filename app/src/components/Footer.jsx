// components/Footer.jsx
import Link from 'next/link';

export default function Footer() {
  return (
    <footer role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="nav-logo" style={{ display: 'inline-flex', marginBottom: '0.8rem' }} aria-label="WholCure MedHIPPA">
              <div className="logo-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 26 26" fill="none">
                  <path d="M13 2L20 7V12C20 17 16 21 13 23C10 21 6 17 6 12V7L13 2Z" fill="white" opacity="0.9" />
                  <path d="M11 11H15M13 9V15" stroke="#050d1a" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <span className="logo-text-main" style={{ fontSize: '1.1rem' }}>
                  WholCure
                </span>
                <span className="logo-text-sub">MedHIPPA</span>
              </div>
            </Link>
            <p>Solutions That Grow Your World. Premium medical billing and RCM services trusted by healthcare providers in Karachi and beyond.</p>
           <div className="social-links-container">
  <a
    href="https://www.linkedin.com/company/infotech-solutions-company"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn"
    className="social-btn"
  >
    <i className="fab fa-linkedin-in" aria-hidden="true"></i>
  </a>
  <a
    href="mailto:info@infotechsolutions.cloud"
    aria-label="Email"
    className="social-btn"
  >
    <i className="fas fa-envelope" aria-hidden="true"></i>
  </a>
  <a
    href="tel:+923282296963"
    aria-label="Phone"
    className="social-btn"
  >
    <i className="fas fa-phone" aria-hidden="true"></i>
  </a>
</div>
          </div>

          <div className="footer-col">
            <h5>Services</h5>
            <ul className="footer-links">
              <li><Link href="/services#rcm">Revenue Cycle Management</Link></li>
              <li><Link href="/services#coding">Medical Coding</Link></li>
              <li><Link href="/services#ar">AR Recovery</Link></li>
              <li><Link href="/services#credentialing">Credentialing</Link></li>
              <li><Link href="/services#denial">Denial Management</Link></li>
              <li><Link href="/services#eligibility">Eligibility Verification</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h5>Company</h5>
            <ul className="footer-links">
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/technology">Technology</Link></li>
              <li><Link href="/compliance">Compliance</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h5>Contact</h5>
            <ul className="footer-links">
              <li><a href="mailto:info@infotechsolutions.cloud">info@infotechsolutions.cloud</a></li>
              <li><a href="tel:+923282296963">+92 328 2296963</a></li>
              <li><a href="#" aria-label="Location">📍 Karachi, Pakistan</a></li>
              <li>
                <a href="https://www.infotechsolutions.cloud" target="_blank" rel="noopener noreferrer">
                  www.infotechsolutions.cloud
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 WholCure MedHIPPA. All rights reserved. HIPAA & HITECH Compliant.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link href="#" style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Privacy Policy
            </Link>
            <Link href="#" style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Terms of Service
            </Link>
            <Link href="#" style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              HIPAA Notice
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}