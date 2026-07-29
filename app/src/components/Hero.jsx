import Link from 'next/link';

export default function Hero() {
  return (
    <section className="hero" id="hero" aria-label="Hero section">
      <canvas id="particles-canvas" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}></canvas>
      <div className="bg-grid" aria-hidden="true"></div>
      <div className="bg-radial hero-orb-1" aria-hidden="true"></div>
      <div className="bg-radial hero-orb-2" aria-hidden="true"></div>

      {/* Floating 3D Cards */}
      <div className="hero-3d-wrap" aria-hidden="true">
        <div className="float-card" style={{ top: '20%', left: '5%' }}>
          <div className="fc-icon" style={{ background: 'rgba(10,132,255,0.15)' }}>💳</div>
          <div>
            <div style={{ fontWeight: 600, color: '#f0f6ff' }}>Clean Claims</div>
            <div style={{ fontSize: '0.75rem' }}>99.2% accuracy</div>
          </div>
        </div>
        <div className="float-card" style={{ top: '35%', right: '4%', animationDelay: '-2s' }}>
          <div className="fc-icon" style={{ background: 'rgba(0,212,170,0.15)' }}>📊</div>
          <div>
            <div style={{ fontWeight: 600, color: '#f0f6ff' }}>AR Recovery</div>
            <div style={{ fontSize: '0.75rem' }}>90% rate</div>
          </div>
        </div>
        <div className="float-card" style={{ bottom: '25%', left: '6%', animationDelay: '-4s' }}>
          <div className="fc-icon" style={{ background: 'rgba(255,60,92,0.15)' }}>🔒</div>
          <div>
            <div style={{ fontWeight: 600, color: '#f0f6ff' }}>HIPAA Secure</div>
            <div style={{ fontSize: '0.75rem' }}>100% compliant</div>
          </div>
        </div>
      </div>

      <div className="hero-content" role="main">
        <div className="hero-badge">
          <span className="badge-dot"></span>
          Karachi's Premier Medical Billing & RCM Partner
        </div>

        <h1>
          Precision Healthcare<br />
          <span className="gradient-text">Revenue Solutions</span><br />
          That Grow Your Practice
        </h1>

        <p className="hero-sub">
          WholCure MedHIPPA delivers end-to-end Revenue Cycle Management, medical billing, and coding with a proven 90% AR recovery rate — fully HIPAA & HITECH compliant.
        </p>

        <div className="hero-ctas">
          <Link href="/contact" className="btn btn-primary">
            <i className="fas fa-rocket" aria-hidden="true"></i>
            Start Free Consultation
          </Link>
          <Link href="/services" className="btn btn-outline">
            <i className="fas fa-layer-group" aria-hidden="true"></i>
            Explore Services
          </Link>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-num" data-count="90" data-suffix="%">0%</div>
            <div className="stat-label">AR Recovery Rate</div>
          </div>
          <div className="stat-item">
            <div className="stat-num" data-count="5" data-suffix="+ Yrs">0+ Yrs</div>
            <div className="stat-label">Industry Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-num" data-count="15" data-suffix="+">0+</div>
            <div className="stat-label">Software Platforms</div>
          </div>
          <div className="stat-item">
            <div className="stat-num" data-count="100" data-suffix="%">0%</div>
            <div className="stat-label">HIPAA Compliant</div>
          </div>
        </div>
      </div>
    </section>
  );
}