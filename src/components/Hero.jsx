import React from 'react';
import { Shield, TrendingUp, Lock, Zap } from 'lucide-react';
import { wellArchitectedPillars } from '../data/architectureData';

const iconMap = {
  Shield: Shield,
  TrendingUp: TrendingUp,
  Lock: Lock,
  Zap: Zap
};

export default function Hero() {
  return (
    <header id="hero" className="hero-section">
      <div className="hero-inner">
        <div className="hero-top-badge">
          <span>AWS Capstone Project</span> • Reference Architecture
        </div>
        <h1 className="hero-title-gradient">
          AWS Three-Tier Web Application Architecture
        </h1>
        <p className="hero-subtext">
          An enterprise-grade, highly available, and scalable reference architecture deployed across Multi-AZ Amazon VPC, featuring Elastic Load Balancing, EC2 Auto Scaling, and Amazon RDS MySQL Multi-AZ.
        </p>

        <div className="pillars-flex">
          {wellArchitectedPillars.map((pillar) => {
            const IconComponent = iconMap[pillar.icon] || Shield;
            return (
              <div key={pillar.id} className="pillar-card" title={pillar.desc}>
                <IconComponent size={18} color="var(--aws-orange)" />
                <span>{pillar.title}</span>
              </div>
            );
          })}
        </div>
      </div>
    </header>
  );
}
