import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [target, setTarget] = useState('192.168.1.1');
  const [port, setPort] = useState(22);
  const [timeout, setTimeout] = useState(10);
  const [scanType, setScanType] = useState<'basic' | 'full' | 'aggressive'>('basic');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        target,
        port: port !== 22 ? port : undefined,
        timeout: timeout > 0 ? timeout : undefined,
        scanType
      });
    }
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">Shellme Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Target IP/Hostname</label>
          <input type="text" value={target} onChange={(e) => setTarget(e.target.value)} placeholder="192.168.1.1" className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">SSH Port: {port}</label>
          <input type="number" min="1" max="65535" value={port} onChange={(e) => setPort(parseInt(e.target.value) || 22)} className="glass-input neon-input" disabled={isScanning} />
        </div>
        <div className="form-group">
          <label className="form-label">Scan Type</label>
          <select value={scanType} onChange={(e) => setScanType(e.target.value as 'basic' | 'full' | 'aggressive')} className="glass-input neon-input" disabled={isScanning}>
            <option value="basic">Basic</option>
            <option value="full">Full</option>
            <option value="aggressive">Aggressive</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Timeout: {timeout}s</label>
          <input type="range" min="1" max="60" value={timeout} onChange={(e) => setTimeout(parseInt(e.target.value))} className="neon-slider" disabled={isScanning} />
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button type="submit" className={`scan-button neon-button ${isScanning ? 'pulsing' : ''}`}>
          {isScanning ? 'Stop Scan' : 'Start SSH Scan'}
        </button>
      </form>
    </div>
  );
};
