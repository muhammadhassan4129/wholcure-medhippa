export default function TrustBadges() {
  return (
    <section style={{ padding: '40px 0', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="container">
        <div className="trust-row">
          <div className="trust-badge"><i className="fas fa-shield-halved"></i> HIPAA Compliant</div>
          <div className="trust-badge"><i className="fas fa-lock"></i> HITECH Certified</div>
          <div className="trust-badge"><i className="fas fa-check-circle"></i> Clean Claims Expert</div>
          <div className="trust-badge"><i className="fas fa-chart-line"></i> 90% AR Recovery</div>
          <div className="trust-badge"><i className="fas fa-star"></i> 5+ Years Excellence</div>
          <div className="trust-badge"><i className="fas fa-hospital"></i> Multi-Specialty</div>
        </div>
      </div>
    </section>
  );
}