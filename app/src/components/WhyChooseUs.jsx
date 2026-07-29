export default function WhyChooseUs() {
  return (
    <section className="section" id="why" style={{ background: 'linear-gradient(to bottom, #071428, var(--bg-dark))' }} aria-label="Why choose WholCure">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">
            <i className="fas fa-award" aria-hidden="true"></i> Why WholCure
          </div>
          <h2>
            The <span className="gradient-text">Difference</span> We Make
          </h2>
          <p>Trusted by healthcare providers for transparent, results-driven revenue cycle management.</p>
        </div>

        <div className="why-grid">
          <div className="why-card reveal">
            <span className="why-icon">🏆</span>
            <h4>Proven Track Record</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              5+ years of successful RCM projects. Our results speak louder than promises.
            </p>
          </div>
          <div className="why-card reveal reveal-delay-1">
            <span className="why-icon">🔐</span>
            <h4>HIPAA & HITECH Secure</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Your patient data is protected with military-grade compliance standards at all times.
            </p>
          </div>
          <div className="why-card reveal reveal-delay-2">
            <span className="why-icon">🖥️</span>
            <h4>15+ Software Platforms</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Proficient in ECW, Athena, Kareo, Tebra, NextGen, AdvancedMD, and more.
            </p>
          </div>
          <div className="why-card reveal reveal-delay-3">
            <span className="why-icon">📞</span>
            <h4>Dedicated Support</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Direct access to your billing team. No phone trees, no delays — real humans who care.
            </p>
          </div>
          <div className="why-card reveal">
            <span className="why-icon">⚡</span>
            <h4>Fast Turnaround</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Claims submitted within 24 hours. Denials appealed within 48 hours. Speed matters.
            </p>
          </div>
          <div className="why-card reveal reveal-delay-1">
            <span className="why-icon">📊</span>
            <h4>Transparent Reporting</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Real-time dashboards and monthly practice reports so you always know where you stand.
            </p>
          </div>
          <div className="why-card reveal reveal-delay-2">
            <span className="why-icon">🎯</span>
            <h4>Customized Solutions</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              No one-size-fits-all. Every solution is tailored to your specialty, practice, and goals.
            </p>
          </div>
          <div className="why-card reveal reveal-delay-3">
            <span className="why-icon">🌱</span>
            <h4>Practice Growth</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              Beyond billing — we help you attract new patients with targeted marketing strategies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}