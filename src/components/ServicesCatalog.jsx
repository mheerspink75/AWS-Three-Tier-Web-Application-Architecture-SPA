import React from 'react';
import { Globe, Scale, Shield, Server, TrendingUp, Database, Zap } from 'lucide-react';
import { awsServices } from '../data/architectureData';

const iconCatalog = {
  Globe: Globe,
  Scale: Scale,
  Shield: Shield,
  Server: Server,
  TrendingUp: TrendingUp,
  Database: Database,
  Zap: Zap
};

export default function ServicesCatalog() {
  return (
    <section id="services" className="section-container">
      <div className="section-head">
        <span className="section-tagline">Service Selection</span>
        <h2 className="section-heading">AWS Services &amp; Architectural Rationale</h2>
        <p className="section-description">
          Detailed technical rationale for every AWS cloud service selected in this reference design, including architectural capabilities and design benefits.
        </p>
      </div>

      <div className="services-catalog-grid">
        {awsServices.map((service) => {
          const Icon = iconCatalog[service.icon] || Server;
          return (
            <div key={service.id} className="svc-catalog-card">
              <div className="svc-head-flex">
                <div className="svc-icon-sq" style={{ color: service.color }}>
                  <Icon size={24} />
                </div>
                <div className="svc-title-meta">
                  <h3>{service.name}</h3>
                  <span className="svc-category-label">{service.category}</span>
                </div>
              </div>

              <p className="svc-purpose-text">{service.description}</p>

              <div className="svc-benefits-panel">
                <div className="svc-benefits-header">Key Architectural Benefits</div>
                <ul className="benefits-ul-list">
                  {service.benefits.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
