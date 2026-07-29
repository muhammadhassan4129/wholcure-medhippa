'use-client'

export default function RiskManagementSection() {
  const risks = [
    { title: 'HIPAA Fines', desc: 'Up to $1.9M per violation category per year for willful neglect' },
    { title: 'False Claims Liability', desc: 'Incorrect billing can trigger federal False Claims Act investigations' },
    { title: 'Payer Audits', desc: 'RAC, MAC, and OIG audits can result in large recoupments' },
    { title: 'Revenue Loss', desc: 'Uncollected revenue from poor AR management and denials' }
  ];

  const solutions = [
    { title: 'Full HIPAA Framework', desc: 'Complete Privacy, Security, and Breach Notification Rule compliance' },
    { title: 'Accurate Billing Practices', desc: 'Multi-level QA prevents billing errors that trigger audits and recoupments' },
    { title: 'Audit-Ready Documentation', desc: 'Complete records maintained for every claim, every action, every decision' },
    { title: 'Maximum Revenue Collection', desc: '90% AR recovery rate with transparent reporting on every dollar' }
  ];

  return (
    <section className="section" aria-label="Risk and protection">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">
            <i className="fas fa-balance-scale" aria-hidden="true"></i> Risk Management
          </div>
          <h2>
            Protecting You From<br /><span className="gradient-text">Compliance Risks</span>
          </h2>
          <p>Non-compliance isn't just a legal risk — it's a revenue risk. Our compliance framework shields your practice from both.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }} className="reveal">
          {/* Risks */}
          <div>
            <h4 style={{ color: 'var(--red)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <i className="fas fa-triangle-exclamation"></i> Compliance Risks Without Us
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {risks.map((risk, idx) => (
                <div key={idx} className="risk-item">
                  <i className="fas fa-x" style={{ color: 'var(--red)', marginTop: '3px', flexShrink: 0 }}></i>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{risk.title}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{risk.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Protective Solutions */}
          <div>
            <h4 style={{ color: 'var(--accent)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <i className="fas fa-shield-halved"></i> Our Protective Shield
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {solutions.map((sol, idx) => (
                <div key={idx} className="solution-item">
                  <i className="fas fa-check" style={{ color: 'var(--accent)', marginTop: '3px', flexShrink: 0 }}></i>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{sol.title}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{sol.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}