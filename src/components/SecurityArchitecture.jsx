import React from 'react';
import { Shield, Lock, Key, Network } from 'lucide-react';
import { securityGroupMatrix, subnetTable } from '../data/architectureData';

export default function SecurityArchitecture() {
  return (
    <section id="security" className="section-container">
      <div className="section-head">
        <span className="section-tagline">Zero Trust &amp; Isolation</span>
        <h2 className="section-heading">Security Architecture &amp; Access Controls</h2>
        <p className="section-description">
          Strict defense-in-depth controls isolate tiers from public exposure, enforcing least-privilege security from public internet ingress down to the transactional database.
        </p>
      </div>

      <div className="security-split-grid">
        {/* Security Groups Matrix */}
        <div className="dashboard-card">
          <div className="card-title-row">
            <Shield size={22} color="var(--aws-orange)" />
            <h3>Security Groups Isolation Matrix</h3>
          </div>
          <p>
            Each architectural layer permits ingress communication <strong>strictly from the tier immediately above it</strong>, blocking direct external exposure:
          </p>

          <div className="sg-responsive-table">
            <table className="sg-data-table">
              <thead>
                <tr>
                  <th>Security Group</th>
                  <th>Inbound Protocol / Port</th>
                  <th>Allowed Source</th>
                  <th>Destination Tier</th>
                </tr>
              </thead>
              <tbody>
                {securityGroupMatrix.map((sg, idx) => (
                  <tr key={idx}>
                    <td>
                      <strong>{sg.name}</strong>
                    </td>
                    <td>
                      <span className="port-tag-pill">{sg.inbound}</span>
                    </td>
                    <td>
                      <span className="source-tag-pill">{sg.source}</span>
                    </td>
                    <td>{sg.destination}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* IAM & Governance */}
        <div className="dashboard-card">
          <div className="card-title-row">
            <Key size={22} color="var(--aws-orange)" />
            <h3>IAM Roles &amp; Governance</h3>
          </div>
          <p>
            <strong>Least-Privilege Principles:</strong>
          </p>
          <ul className="ops-bullet-list">
            <li>
              <strong>IAM Instance Profiles:</strong> EC2 instances obtain short-lived credentials via AWS STS.
            </li>
            <li>
              <strong>Zero Static Keys:</strong> No AWS access keys or secrets are stored in code or on server disks.
            </li>
            <li>
              <strong>SSM Session Manager:</strong> Administrative access is managed via Systems Manager, eliminating open SSH (Port 22).
            </li>
            <li>
              <strong>Database Isolation:</strong> RDS MySQL instances reside in private subnets with no public internet routing.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
