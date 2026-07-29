'use client';
import Link from 'next/link';

export default function AboutSection() {
  return (
    <section className="section" id="about" aria-label="About WholCure MedHIPPA">
      <div className="container">
        <div className="about-split">
          <div className="reveal">
            <div className="section-label">
              <i className="fas fa-circle-info" aria-hidden="true"></i> About Us
            </div>
            <h2>
              Where Healthcare Meets<br />
              <span className="gradient-text">Financial Excellence</span>
            </h2>
            <p style={{ marginTop: '1.2rem', marginBottom: '1.5rem' }}>
              WholCure MedHIPPA is a premium medical billing and Revenue Cycle Management firm based in Karachi, Pakistan. With over five years of hands-on experience serving healthcare providers across specialties, we combine deep domain expertise with cutting-edge billing technology to optimize your practice's financial health.
            </p>
            <p style={{ marginBottom: '2rem' }}>
              Our team manages the full lifecycle of healthcare financial operations — from eligibility verification and medical coding to credentialing, claims management, and AR recovery — all while maintaining strict HIPAA and HITECH compliance.
            </p>

            <ul className="feature-list">
              <li><span className="check"><i className="fas fa-check" aria-hidden="true"></i></span> Full lifecycle Revenue Cycle Management</li>
              <li><span className="check"><i className="fas fa-check" aria-hidden="true"></i></span> 90% proven AR recovery rate for aged claims</li>
              <li><span className="check"><i className="fas fa-check" aria-hidden="true"></i></span> HIPAA & HITECH compliant at every step</li>
              <li><span className="check"><i className="fas fa-check" aria-hidden="true"></i></span> Multi-state medical licensing & credentialing</li>
              <li><span className="check"><i className="fas fa-check" aria-hidden="true"></i></span> Transparent billing with real-time reporting</li>
            </ul>

            <div style={{ marginTop: '2rem' }}>
              <Link href="/about" className="btn btn-primary">
                <i className="fas fa-arrow-right" aria-hidden="true"></i>
                Our Story
              </Link>
            </div>
          </div>

          <div className="reveal reveal-delay-2">
            {/* Dashboard Preview */}
            <div className="dashboard-preview" data-tilt>
              <div className="db-topbar">
                <div className="db-dot" style={{ background: '#ff3b5c' }}></div>
                <div className="db-dot" style={{ background: '#ffd60a' }}></div>
                <div className="db-dot" style={{ background: '#00d4aa' }}></div>
                <span style={{ fontSize: '0.78rem', color: 'rgba(200,220,255,0.5)', marginLeft: '0.8rem' }}>Practice Revenue Dashboard</span>
              </div>
              <div className="db-body">
                <div className="db-row">
                  <div className="db-stat-mini">
                    <div className="label">Monthly Revenue</div>
                    <div className="value" style={{ color: '#0a84ff' }}>$248K</div>
                  </div>
                  <div className="db-stat-mini">
                    <div className="label">Claims Approved</div>
                    <div className="value" style={{ color: '#00d4aa' }}>97.4%</div>
                  </div>
                  <div className="db-stat-mini">
                    <div className="label">AR Days</div>
                    <div className="value" style={{ color: '#ffd60a' }}>28d</div>
                  </div>
                </div>

                <div style={{ fontSize: '0.75rem', color: 'rgba(150,175,215,0.6)', marginBottom: '0.5rem' }}>Revenue Trend (12 months)</div>
                <div className="db-chart-bar">
                  <div className="db-bar" style={{ height: '55%' }}></div>
                  <div className="db-bar" style={{ height: '45%' }}></div>
                  <div className="db-bar" style={{ height: '70%' }}></div>
                  <div className="db-bar" style={{ height: '60%' }}></div>
                  <div className="db-bar" style={{ height: '80%' }}></div>
                  <div className="db-bar" style={{ height: '75%' }}></div>
                  <div className="db-bar" style={{ height: '90%' }}></div>
                  <div className="db-bar" style={{ height: '65%' }}></div>
                  <div className="db-bar" style={{ height: '85%' }}></div>
                  <div className="db-bar" style={{ height: '92%' }}></div>
                  <div className="db-bar" style={{ height: '78%' }}></div>
                  <div className="db-bar" style={{ height: '95%' }}></div>
                </div>

                <div style={{ marginTop: '1rem' }}>
                  <div className="progress-bar-wrap">
                    <div className="progress-label"><span>AR Recovery</span><span>90%</span></div>
                    <div className="progress-track"><div className="progress-fill" data-width="90"></div></div>
                  </div>
                  <div className="progress-bar-wrap">
                    <div className="progress-label"><span>Clean Claims Rate</span><span>97%</span></div>
                    <div className="progress-track"><div className="progress-fill" data-width="97"></div></div>
                  </div>
                  <div className="progress-bar-wrap">
                    <div className="progress-label"><span>HIPAA Compliance</span><span>100%</span></div>
                    <div className="progress-track"><div className="progress-fill" data-width="100"></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}