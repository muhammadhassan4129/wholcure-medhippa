import Link from 'next/link';

export default function ServicesOverview() {
  return (
    <section
      className="section"
      id="services"
      style={{ background: 'linear-gradient(to bottom, var(--bg-dark), #071428)' }}
      aria-label="Services overview"
    >
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">
            <i className="fas fa-cubes" aria-hidden="true"></i> What We Do
          </div>
          <h2>
            Comprehensive <span className="gradient-text">Revenue Cycle</span> Services
          </h2>
          <p>
            From front-end eligibility to back-end AR recovery — we handle every step of your revenue cycle with precision, transparency, and proven results.
          </p>
        </div>

        <div className="services-grid">
          <article className="service-card glass-card reveal" data-tilt>
            <div
              className="service-icon-wrap"
              style={{ background: 'rgba(10,132,255,0.12)', border: '1px solid rgba(10,132,255,0.2)' }}
            >
              💼
            </div>
            <h3>Revenue Cycle Management</h3>
            <p>Full lifecycle RCM services — from patient registration and eligibility to final payment posting and practice management reporting.</p>
            <span className="service-tag" style={{ background: 'rgba(10,132,255,0.1)', color: 'var(--primary)' }}>
              Core Service
            </span>
          </article>

          <article className="service-card glass-card reveal reveal-delay-1" data-tilt>
            <div
              className="service-icon-wrap"
              style={{ background: 'rgba(0,212,170,0.12)', border: '1px solid rgba(0,212,170,0.2)' }}
            >
              🔬
            </div>
            <h3>Medical Coding</h3>
            <p>Accurate ICD-10, CPT, and HCPCS coding across specialties. We eliminate coding errors that cost practices thousands in denied claims.</p>
            <span className="service-tag" style={{ background: 'rgba(0,212,170,0.1)', color: 'var(--accent)' }}>
              High Accuracy
            </span>
          </article>

          <article className="service-card glass-card reveal reveal-delay-2" data-tilt>
            <div
              className="service-icon-wrap"
              style={{ background: 'rgba(255,60,92,0.12)', border: '1px solid rgba(255,60,92,0.2)' }}
            >
              📈
            </div>
            <h3>AR Recovery</h3>
            <p>Specialized aged-claim recovery services with a consistent 90% recovery rate. We turn outstanding balances into collected revenue.</p>
            <span className="service-tag" style={{ background: 'rgba(255,60,92,0.1)', color: 'var(--red)' }}>
              90% Rate
            </span>
          </article>

          <article className="service-card glass-card reveal" data-tilt>
            <div
              className="service-icon-wrap"
              style={{ background: 'rgba(255,214,10,0.12)', border: '1px solid rgba(255,214,10,0.2)' }}
            >
              🛡️
            </div>
            <h3>Eligibility Verification</h3>
            <p>Real-time insurance eligibility verification and benefits confirmation before service delivery — preventing costly denials at the source.</p>
            <span className="service-tag" style={{ background: 'rgba(255,214,10,0.1)', color: 'var(--yellow)' }}>
              Real-Time
            </span>
          </article>

          <article className="service-card glass-card reveal reveal-delay-1" data-tilt>
            <div
              className="service-icon-wrap"
              style={{ background: 'rgba(10,132,255,0.12)', border: '1px solid rgba(10,132,255,0.2)' }}
            >
              📋
            </div>
            <h3>Medical Credentialing</h3>
            <p>Provider credentialing and enrollment across multiple payers and states. We handle the complexity so providers can focus on patient care.</p>
            <span className="service-tag" style={{ background: 'rgba(10,132,255,0.1)', color: 'var(--primary)' }}>
              Multi-State
            </span>
          </article>

          <article className="service-card glass-card reveal reveal-delay-2" data-tilt>
            <div
              className="service-icon-wrap"
              style={{ background: 'rgba(0,212,170,0.12)', border: '1px solid rgba(0,212,170,0.2)' }}
            >
              🚫
            </div>
            <h3>Denial Management</h3>
            <p>Root-cause analysis and rapid resolution of denied claims. We identify patterns, fix workflows, and maximize your reimbursements.</p>
            <span className="service-tag" style={{ background: 'rgba(0,212,170,0.1)', color: 'var(--accent)' }}>
              Fast Resolution
            </span>
          </article>
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link href="/services" className="btn btn-primary">
            <i className="fas fa-layer-group" aria-hidden="true"></i> View All Services
          </Link>
        </div>
      </div>
    </section>
  );
}