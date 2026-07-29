export default function ServicesHero() {
  return (
    <section className="page-hero" style={{ background: 'var(--gradient-hero)' }} aria-label="Services header">
      <canvas id="particles-canvas" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}></canvas>
      <div className="bg-grid" aria-hidden="true"></div>
      <div 
        className="bg-radial" 
        style={{ width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(10,132,255,0.15) 0%, transparent 70%)', top: '-100px', right: '-100px' }} 
        aria-hidden="true"
      ></div>

      <div className="page-hero-content">
        {/* Badge reveal */}
        <div className="section-label reveal" style={{ margin: '0 auto 1rem', display: 'table' }}>
          <i className="fas fa-cubes" aria-hidden="true"></i> Our Services
        </div>

        {/* Heading reveal with delay 1 */}
        <h1 className="reveal reveal-delay-1">
          <span className="gradient-text">Full Spectrum</span><br />Healthcare Billing Solutions
        </h1>

        {/* Paragraph reveal with delay 2 */}
        <p className="reveal reveal-delay-2" style={{ marginTop: '1rem', fontSize: '1.1rem' }}>
          From front-end eligibility to back-end AR recovery — every service designed to maximize your practice revenue and minimize administrative burden.
        </p>

        {/* Trust Row reveal with delay 3 */}
        <div className="trust-row reveal reveal-delay-3" style={{ marginTop: '1.8rem' }}>
          <div className="trust-badge"><i className="fas fa-shield-halved"></i> HIPAA Secure</div>
          <div className="trust-badge"><i className="fas fa-chart-line"></i> 90% AR Recovery</div>
          <div className="trust-badge"><i className="fas fa-check-circle"></i> 15+ Platforms</div>
        </div>
      </div>
    </section>
  );
}