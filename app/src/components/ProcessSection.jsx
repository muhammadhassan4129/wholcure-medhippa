export default function ProcessSection() {
  return (
    <section className="section process-section" id="process" aria-label="Our process">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-label">
            <i className="fas fa-arrows-spin" aria-hidden="true"></i> How It Works
          </div>
          <h2>
            Our <span className="gradient-text">7-Step RCM</span> Process
          </h2>
          <p>A streamlined, transparent process designed to maximize your revenue at every stage of the billing lifecycle.</p>
        </div>

        <div className="process-steps">
          <div className="process-step reveal">
            <div className="step-num">01</div>
            <h4>Eligibility Check</h4>
            <p>Real-time insurance verification and benefits confirmation before the patient arrives.</p>
          </div>
          <div className="process-step reveal reveal-delay-1">
            <div className="step-num">02</div>
            <h4>Pre-Authorization</h4>
            <p>Obtaining required prior authorizations to prevent service-level denials.</p>
          </div>
          <div className="process-step reveal reveal-delay-2">
            <div className="step-num">03</div>
            <h4>Medical Coding</h4>
            <p>Accurate ICD-10, CPT coding by certified coders with specialty expertise.</p>
          </div>
          <div className="process-step reveal reveal-delay-3">
            <div className="step-num">04</div>
            <h4>Clean Claim Submission</h4>
            <p>Scrubbing and submitting claims that meet all payer-specific requirements first time.</p>
          </div>
          <div className="process-step reveal">
            <div className="step-num">05</div>
            <h4>Payment Posting</h4>
            <p>Accurate posting of EOBs, ERAs, and patient payments with reconciliation.</p>
          </div>
          <div className="process-step reveal reveal-delay-1">
            <div className="step-num">06</div>
            <h4>Denial Management</h4>
            <p>Root-cause analysis, appeal filing, and corrective action on denied claims.</p>
          </div>
          <div className="process-step reveal reveal-delay-2">
            <div className="step-num">07</div>
            <h4>Reporting & Insights</h4>
            <p>Comprehensive practice management reports with actionable financial insights.</p>
          </div>
        </div>
      </div>
    </section>
  );
}