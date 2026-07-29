const painPoints = [
  { title: 'Coding Errors', desc: 'Incorrect codes lead to automatic denials, underpayments, and compliance violations.' },
  { title: 'Complex Payer Guidelines', desc: 'Each payer has unique rules that change constantly — hard to track and easy to violate.' },
  { title: 'Claim Denials', desc: 'High denial rates drain staff time, delay cash flow, and erode practice profitability.' },
  { title: 'Lack of Information', desc: 'Incomplete patient or insurance data at time of service creates avoidable downstream problems.' },
  { title: 'Insufficient Workflow', desc: 'Disconnected billing processes leave money uncollected and create compliance gaps.' },

];

const solutions = [
  { title: 'Certified Coders + QA Review', desc: 'Every claim undergoes multi-level coding review by specialty-trained certified coders.' },
  { title: 'Payer Intelligence Database', desc: 'We maintain up-to-date payer rules for all major carriers, applying them automatically.' },
  { title: 'Denial Prevention + Recovery', desc: 'Proactive scrubbing prevents denials; our rapid appeal process recovers those that slip through.' },
   { title: 'Real-Time Eligibility System', desc: 'Insurance verified before every visit — eliminating data gaps and front-end denials.' },
    { title: 'End-to-End Integrated RCM', desc: 'A single, connected workflow from scheduling to collection — no gaps, no dropped claims.' }
];

export default function PainPointsSection() {
  const delayClasses = ['', 'reveal-delay-1', 'reveal-delay-2', 'reveal-delay-3'];

  return (
    <section className="section" style={{ background: 'linear-gradient(to bottom, var(--bg-dark), #071428)' }} aria-label="Problems and solutions">
      <div className="container">
        {/* Section Header with reveal */}
        <div className="section-header reveal">
          <div className="section-label"><i className="fas fa-stethoscope" aria-hidden="true"></i> Problem → Solution</div>
          <h2>Common Billing <span className="gradient-text">Challenges</span> We Solve</h2>
        </div>

        <div className="ps-grid">
          {/* Left Column: Pain Points */}
          <div>
            <h4 className="reveal" style={{ color: 'var(--red)', marginBottom: '1rem', fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              ❌ Common Pain Points
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {painPoints.map((item, i) => (
                <div className={`pain-point-card reveal ${delayClasses[i % delayClasses.length]}`} key={i}>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.3rem' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Solutions */}
          <div>
            <h4 className="reveal reveal-delay-1" style={{ color: 'var(--accent)', marginBottom: '1rem', fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              ✅ Our Solutions
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {solutions.map((item, i) => (
                <div className={`solution-card reveal ${delayClasses[(i + 1) % delayClasses.length]}`} key={i}>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.3rem' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}