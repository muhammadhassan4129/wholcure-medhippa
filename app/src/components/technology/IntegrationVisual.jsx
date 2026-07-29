import React from 'react';

export default function IntegrationVisual() {
  return (
    <section className="section" style={{ background: 'linear-gradient(to bottom, var(--bg-dark), #071428)' }} aria-label="Integration overview">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">
            <i className="fas fa-network-wired" aria-hidden="true"></i> Seamless Integration
          </div>
          <h2>We Work <span className="gradient-text">Inside</span> Your Existing System</h2>
          <p>No workflow disruptions. No software changes. We plug directly into your existing EHR and PM platform.</p>
        </div>

        <div className="integration-visual reveal">
          {/* Left Side Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div className="glass-card" style={{ padding: '1rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
              <span style={{ fontSize: '1.2rem' }}>🏥</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Your EHR System</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>eCW, Athena, Kareo...</div>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '1rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
              <span style={{ fontSize: '1.2rem' }}>👨‍⚕️</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Your Practice</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Zero disruption</div>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '1rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
              <span style={{ fontSize: '1.2rem' }}>📋</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Patient Data</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>HIPAA secured</div>
              </div>
            </div>
          </div>

          {/* Center Hub */}
          <div className="int-center">
            <div style={{ width: '2px', height: '40px', background: 'var(--gradient-accent)', opacity: 0.4, margin: '0 auto' }}></div>
            <div className="int-hub" aria-hidden="true">⚡</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '0.5rem' }}>
              WholCure<br/>Engine
            </div>
            <div style={{ width: '2px', height: '40px', background: 'var(--gradient-accent)', opacity: 0.4, margin: '0 auto' }}></div>
          </div>

          {/* Right Side Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div className="glass-card" style={{ padding: '1rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
              <span style={{ fontSize: '1.2rem' }}>💰</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Clean Claims</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>99%+ acceptance</div>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '1rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
              <span style={{ fontSize: '1.2rem' }}>📊</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Revenue Reports</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Real-time dashboards</div>
              </div>
            </div>

            <div className="glass-card" style={{ padding: '1rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
              <span style={{ fontSize: '1.2rem' }}>📈</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Collected Revenue</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>90% AR recovery</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}