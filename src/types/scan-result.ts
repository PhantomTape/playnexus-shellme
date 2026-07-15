export interface ShellmeResult {
  id: string;
  target: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  vulnerabilities: SSHVulnerability[];
  services: SSHService[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface SSHVulnerability {
  id: string;
  type: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  cve?: string;
  affectedVersion?: string;
  recommendation?: string;
  timestamp: Date;
}

export interface SSHService {
  host: string;
  port: number;
  version: string;
  banner: string;
  keyExchange?: string[];
  encryption?: string[];
  mac?: string[];
  compression?: string[];
  timestamp: Date;
}

export interface ShellmeOptions {
  target: string;
  port?: number;
  timeout?: number;
  scanType?: 'basic' | 'full' | 'aggressive';
  verbose?: boolean;
}


