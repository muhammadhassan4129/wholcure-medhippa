export default function ServiceCard({ service, delayClass = "" }) {
  const { icon, title, description, features, tag, tagColor, bgStyle } = service;

  return (
    <div className={`service-detail-card reveal ${delayClass}`}>
      <div className="service-big-icon" style={bgStyle}>
        {icon}
      </div>
      <h3>{title}</h3>
      <p style={{ marginTop: '0.8rem', color: 'var(--text-muted)' }}>
        {description}
      </p>
      <div className="service-features">
        {features.map((feat, idx) => (
          <div className="service-feature-item" key={idx}>
            <i className="fas fa-circle-check"></i> {feat}
          </div>
        ))}
      </div>
      <span 
        className="service-tag" 
        style={{ 
          background: bgStyle.background, 
          color: `var(--${tagColor})`, 
          marginTop: '1.5rem', 
          display: 'inline-block' 
        }}
      >
        {tag}
      </span>
    </div>
  );
}