// components/ArRecoveryHighlight.jsx
import Link from 'next/link';

export default function ArRecoveryHighlight() {
  return (
    <section className="section" id="ar-recovery" aria-label="AR Recovery highlight">
      <div className="container">
        <div className="feature-split">
          <div className="reveal">
            <div className="recovery-badge">
              <div className="rate" data-count="90" data-suffix="%">
                0%
              </div>
              <div className="rate-label">
                AR Recovery
                <br />
                Rate Achieved
              </div>
            </div>
            <div className="section-label">
              <i className="fas fa-chart-pie" aria-hidden="true"></i> Proven Performance
            </div>
            <h2>
              Turn Aged Claims Into
              <br />
              <span className="gradient-text">Collected Revenue</span>
            </h2>
            <p style={{ margin: '1.2rem 0' }}>
              Our specialized AR Recovery team focuses exclusively on aged and denied claims — accounts that other practices have written off. We combine systematic follow-up, payer expertise, and persistent advocacy to achieve industry-leading recovery rates.
            </p>

            <div style={{ margin: '1.5rem 0' }}>
              <div className="progress-bar-wrap">
                <div className="progress-label">
                  <span>Claims 0-30 Days</span>
                  <span>97%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" data-width="97"></div>
                </div>
              </div>
              <div className="progress-bar-wrap">
                <div className="progress-label">
                  <span>Claims 31-90 Days</span>
                  <span>92%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" data-width="92"></div>
                </div>
              </div>
              <div className="progress-bar-wrap">
                <div className="progress-label">
                  <span>Claims 90+ Days (Aged)</span>
                  <span>90%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" data-width="90"></div>
                </div>
              </div>
            </div>

            <Link href="/services#ar" className="btn btn-primary">
              <i className="fas fa-arrow-trend-up" aria-hidden="true"></i> Learn Our AR Process
            </Link>
          </div>

          <div className="reveal reveal-delay-2">
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '340px' }}>
              <div className="orbit-wrap" aria-hidden="true">
                <div className="orbit-ring">
                  <div className="orbit-dot" style={{ background: '#0a84ff', boxShadow: '0 0 12px #0a84ff' }}></div>
                </div>
                <div className="orbit-ring">
                  <div className="orbit-dot" style={{ background: '#00d4aa', boxShadow: '0 0 12px #00d4aa' }}></div>
                </div>
                <div className="orbit-ring">
                  <div className="orbit-dot" style={{ background: '#ffd60a', boxShadow: '0 0 12px #ffd60a' }}></div>
                </div>
                <div className="orbit-center">💰</div>
              </div>
            </div>

            <div className="why-grid" style={{ marginTop: '1.5rem' }}>
              <div className="glass-card" style={{ padding: '1.2rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem', marginBottom: '0.4rem' }}>⚡</div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Rapid Follow-Up</div>
              </div>
              <div className="glass-card" style={{ padding: '1.2rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem', marginBottom: '0.4rem' }}>🎯</div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Payer Expertise</div>
              </div>
              <div className="glass-card" style={{ padding: '1.2rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem', marginBottom: '0.4rem' }}>📊</div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Transparent Reports</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}