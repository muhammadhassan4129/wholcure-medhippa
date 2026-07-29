import React from 'react';

export default function PlatformCard({ platform, delayClass = "", isAdditional = false }) {
  const { icon, name, type, expertiseLevel } = platform;

  return (
    <div className={`platform-card reveal ${delayClass}`} data-tilt>
      <div 
        className="platform-icon" 
        style={isAdditional ? { background: 'rgba(0,212,170,0.1)', borderColor: 'rgba(0,212,170,0.2)' } : {}}
      >
        {icon}
      </div>
      <div className="platform-name">{name}</div>
      <div className="platform-type">{type}</div>

      {expertiseLevel && (
        <div className="platform-expertise">
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'left' }}>
            Expertise Level
          </div>
          <div className="exp-bar">
            <div className="exp-fill progress-fill" data-width={expertiseLevel}></div>
          </div>
        </div>
      )}
    </div>
  );
}