import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel glass-panel">
        <h2 className="panel-title">Scan Results</h2>
        <div className="empty-state">
          <div className="empty-icon">🔐</div>
          <h3>No Results Yet</h3>
          <p>Start an SSH vulnerability scan to see results here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="results-panel glass-panel">
      <h2 className="panel-title">Scan Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {result.duration} seconds
          </div>
        )}
        {result.services && (
          <div className="summary-item">
            <strong>Services:</strong> {result.services.length}
          </div>
        )}
        {result.vulnerabilities && (
          <div className="summary-item">
            <strong>Vulnerabilities:</strong> {result.vulnerabilities.length}
          </div>
        )}
      </div>

      <div className="results-content">
        {result.services && result.services.length > 0 ? (
          <div className="services-section" style={{ marginBottom: '30px' }}>
            <h3 style={{ color: '#00ffff', marginBottom: '15px' }}>SSH Services</h3>
            {result.services.map((service: any, index: number) => (
              <div key={index} className="service-card glass-card">
                <div className="service-header">
                  <div className="service-target">{service.host}:{service.port}</div>
                  <div className="service-version">{service.version}</div>
                </div>
                <div className="service-details">
                  <div className="detail-row">
                    <span className="detail-label">Banner:</span>
                    <span className="detail-value">{service.banner}</span>
                  </div>
                  {service.keyExchange && service.keyExchange.length > 0 && (
                    <div className="detail-row">
                      <span className="detail-label">Key Exchange:</span>
                      <span className="detail-value">{service.keyExchange.join(', ')}</span>
                    </div>
                  )}
                  {service.encryption && service.encryption.length > 0 && (
                    <div className="detail-row">
                      <span className="detail-label">Encryption:</span>
                      <span className="detail-value">{service.encryption.join(', ')}</span>
                    </div>
                  )}
                  {service.mac && service.mac.length > 0 && (
                    <div className="detail-row">
                      <span className="detail-label">MAC:</span>
                      <span className="detail-value">{service.mac.join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {result.vulnerabilities && result.vulnerabilities.length > 0 ? (
          <div className="vulnerabilities-section">
            <h3 style={{ color: '#00ffff', marginBottom: '15px' }}>Vulnerabilities</h3>
            <div className="vulnerabilities-list">
              {result.vulnerabilities.map((vuln: any, index: number) => (
                <div key={index} className={`vuln-card glass-card severity-${vuln.severity}`}>
                  <div className="vuln-header">
                    <div className="vuln-type">{vuln.type}</div>
                    <div className={`vuln-severity ${vuln.severity}`}>{vuln.severity.toUpperCase()}</div>
                  </div>
                  <div className="vuln-details">
                    <div className="detail-row">
                      <span className="detail-label">Description:</span>
                      <span className="detail-value">{vuln.description}</span>
                    </div>
                    {vuln.cve && (
                      <div className="detail-row">
                        <span className="detail-label">CVE:</span>
                        <span className="detail-value">{vuln.cve}</span>
                      </div>
                    )}
                    {vuln.affectedVersion && (
                      <div className="detail-row">
                        <span className="detail-label">Affected Version:</span>
                        <span className="detail-value">{vuln.affectedVersion}</span>
                      </div>
                    )}
                    {vuln.recommendation && (
                      <div className="detail-row">
                        <span className="detail-label">Recommendation:</span>
                        <span className="detail-value">{vuln.recommendation}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
