import React from 'react';
import { Activity, HardDrive, FileText, Wifi } from 'lucide-react';
import { opsServices } from '../data/architectureData';

const opsIconMap = {
  Activity: Activity,
  HardDrive: HardDrive,
  FileText: FileText,
  Wifi: Wifi
};

export default function MonitoringOps() {
  return (
    <section id="monitoring" className="section-container">
      <div className="section-head">
        <span className="section-tagline">Operational Excellence</span>
        <h2 className="section-heading">Monitoring, Operations &amp; Governance</h2>
        <p className="section-description">
          Proactive telemetry, automated disaster recovery, compliance auditing, and secure outbound egress ensure continuous system health and resilience.
        </p>
      </div>

      <div className="ops-quad-grid">
        {opsServices.map((svc) => {
          const Icon = opsIconMap[svc.icon] || Activity;
          return (
            <div key={svc.id} className="ops-feature-card">
              <div className="ops-top-meta">
                <div className="ops-icon-circle" style={{ color: svc.color }}>
                  <Icon size={20} />
                </div>
                <h3>{svc.name}</h3>
              </div>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-dim)', marginBottom: '0.5rem' }}>
                {svc.title}
              </p>

              <ul className="ops-bullet-list">
                {svc.items.map((it, idx) => (
                  <li key={idx}>{it}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
