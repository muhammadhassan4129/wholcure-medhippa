// components/CtaBanner.jsx
import Link from 'next/link';

export default function CtaBanner() {
  return (
    <section className="cta-section" aria-label="Call to action">
      <div className="container">
        <div className="cta-box reveal">
          <div
            className="bg-radial"
            style={{
              width: '500px',
              height: '500px',
              background: 'radial-gradient(circle,rgba(10,132,255,0.15) 0%,transparent 70%)',
              top: '-100px',
              left: '-100px',
            }}
            aria-hidden="true"
          ></div>
          <div
            className="bg-radial"
            style={{
              width: '400px',
              height: '400px',
              background: 'radial-gradient(circle,rgba(0,212,170,0.1) 0%,transparent 70%)',
              bottom: '-80px',
              right: '-80px',
              animationDelay: '-3s',
            }}
            aria-hidden="true"
          ></div>

          <div className="section-label" style={{ margin: '0 auto 1.2rem', display: 'table' }}>
            <i className="fas fa-handshake" aria-hidden="true"></i> Partnership
          </div>
          <h2 style={{ marginBottom: '1rem' }}>
            Ready to Maximize Your
            <br />
            <span className="gradient-text">Practice Revenue?</span>
          </h2>
          <p style={{ maxWidth: '560px', margin: '0 auto 2.5rem' }}>
            Join healthcare providers who trust WholCure MedHIPPA to optimize their revenue cycles. Get a free consultation and practice analysis today.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn btn-primary" style={{ fontSize: '1.05rem', padding: '1rem 2.5rem' }}>
              <i className="fas fa-calendar-check" aria-hidden="true"></i> Book Free Consultation
            </Link>
            <a href="tel:+923282296963" className="btn btn-outline">
              <i className="fas fa-phone" aria-hidden="true"></i> +92 328 2296963
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}