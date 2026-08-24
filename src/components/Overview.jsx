import React from 'react';
import { RefreshCw, CheckCircle2, ListChecks } from 'lucide-react';
import { scenarioSteps, assignmentRequirements } from '../data/architectureData';

export default function Overview() {
  return (
    <section id="overview" className="section-container">
      <div className="section-head">
        <span className="section-tagline">Foundation</span>
        <h2 className="section-heading">Project Overview & Scenario</h2>
        <p className="section-description">
          Designed in accordance with the AWS Well-Architected Framework to deliver decoupled tiers, automated elasticity, and zero-downtime database failover.
        </p>
      </div>

      <div className="overview-two-col">
        {/* Scenario Card */}
        <div className="dashboard-card">
          <div className="card-title-row">
            <RefreshCw size={22} color="var(--aws-blue-light)" />
            <h3>Application Request Scenario</h3>
          </div>
          <p>
            A high-traffic web application receives client requests across the public internet and fulfills dynamic database operations:
          </p>
          <ol className="scenario-list">
            {scenarioSteps.map((item) => (
              <li key={item.step}>
                <strong style={{ color: '#fff' }}>{item.title}: </strong>
                {item.desc}
              </li>
            ))}
          </ol>
        </div>

        {/* Assignment Requirements Card */}
        <div className="dashboard-card">
          <div className="card-title-row">
            <ListChecks size={22} color="var(--aws-orange)" />
            <h3>Architecture Requirements</h3>
          </div>
          <p>
            Key architectural components and criteria satisfied by this design:
          </p>
          <ul className="requirements-grid">
            {assignmentRequirements.map((req, idx) => (
              <li key={idx} className="req-item-flex">
                <CheckCircle2 size={16} className="req-check-icon" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
