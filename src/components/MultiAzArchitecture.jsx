import React, { useState } from 'react';
import {
  Shield,
  Server,
  Database,
  Globe,
  Users,
  Scale,
  Activity,
  HardDrive,
  FileText,
  Key,
  Wifi,
  Info,
  X,
  Zap,
  TrendingUp
} from 'lucide-react';
import { nodeDetails } from '../data/architectureData';

export default function MultiAzArchitecture({
  activeHighlightNodes = [],
  selectedNodeId,
  onSelectNode
}) {
  const [selectedTierFilter, setSelectedTierFilter] = useState('all');

  const handleNodeClick = (nodeId) => {
    onSelectNode(nodeId === selectedNodeId ? null : nodeId);
  };

  const isNodeDimmed = (nodeTier) => {
    if (selectedTierFilter === 'all') return false;
    return selectedTierFilter !== nodeTier;
  };

  const isNodeHighlighted = (nodeId) => {
    return activeHighlightNodes.includes(nodeId);
  };

  const selectedNodeData = selectedNodeId ? nodeDetails[selectedNodeId] : null;

  return (
    <section id="architecture" className="section-container">
      <div className="section-head">
        <span className="section-tagline">Interactive Blueprint</span>
        <h2 className="section-heading">Multi-AZ Reference Architecture Diagram</h2>
        <p className="section-description">
          Explore the multi-tier VPC blueprint across two Availability Zones. Click on any architecture node to inspect subnet allocations, security group rules, open ports, and functional roles.
        </p>
      </div>

      <div className="arch-visual-card">
        {/* Controls & Tier Filters */}
        <div className="arch-toolbar">
          <div className="filters-button-group">
            {[
              { id: 'all', label: 'All Tiers' },
              { id: 'public', label: 'Public Subnet (ALB)' },
              { id: 'app', label: 'App Subnet (EC2)' },
              { id: 'db', label: 'DB Subnet (RDS)' },
              { id: 'support', label: 'Supporting Services' }
            ].map((f) => (
              <button
                key={f.id}
                className={`filter-chip-btn ${selectedTierFilter === f.id ? 'active' : ''}`}
                onClick={() => setSelectedTierFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="legend-flex">
            <div className="legend-chip">
              <div className="legend-swatch" style={{ background: 'var(--aws-blue-light)' }}></div>
              <span>Public Subnet</span>
            </div>
            <div className="legend-chip">
              <div className="legend-swatch" style={{ background: 'var(--aws-orange)' }}></div>
              <span>Private App Subnet</span>
            </div>
            <div className="legend-chip">
              <div className="legend-swatch" style={{ background: 'var(--aws-green-light)' }}></div>
              <span>Private DB Subnet</span>
            </div>
          </div>
        </div>

        {/* Blueprint Layout Container */}
        <div className="blueprint-container">

          {/* External Tier (Clients + Route 53) */}
          <div className="external-ingress-tier">
            {/* Internet Clients */}
            <div
              className={`interactive-node ${selectedNodeId === 'users' ? 'selected' : ''} ${
                isNodeHighlighted('users') ? 'highlighted' : ''
              } ${isNodeDimmed('public') ? 'dimmed' : ''}`}
              onClick={() => handleNodeClick('users')}
            >
              <div className="node-icon-holder" style={{ color: 'var(--aws-blue-light)' }}>
                <Users size={24} />
              </div>
              <div className="node-main-title">Internet Clients</div>
              <div className="node-subtext">Global End Users / Browsers</div>
              <span className="node-badge-bottom">HTTPS / 443</span>
            </div>

            <div className={`arrow-divider ${isNodeHighlighted('users') || isNodeHighlighted('route53') ? 'active' : ''}`}>
              ➜
            </div>

            {/* Route 53 */}
            <div
              className={`interactive-node ${selectedNodeId === 'route53' ? 'selected' : ''} ${
                isNodeHighlighted('route53') ? 'highlighted' : ''
              } ${isNodeDimmed('public') ? 'dimmed' : ''}`}
              onClick={() => handleNodeClick('route53')}
            >
              <div className="node-icon-holder" style={{ color: 'var(--aws-orange)' }}>
                <Globe size={24} />
              </div>
              <div className="node-main-title">Amazon Route 53</div>
              <div className="node-subtext">Highly Available DNS</div>
              <span className="node-badge-bottom">Port 53 / Global</span>
            </div>
          </div>

          <div className="arrow-divider">▼</div>

          {/* Amazon VPC Boundary */}
          <div className="vpc-outer-box">
            <div className="vpc-top-bar">
              <div className="vpc-title-badge">
                <Shield size={20} />
                <span>Amazon VPC (10.0.0.0/16 Multi-AZ Architecture)</span>
              </div>
              <span className="vpc-cidr-badge">Network Isolation</span>
            </div>

            {/* AZ Columns Split */}
            <div className="az-columns-split">

              {/* AZ-A Column */}
              <div className="az-box-column">
                <div className="az-col-header">
                  <span className="az-col-title">📍 Availability Zone A (AZ-A)</span>
                  <span className="node-badge-bottom">Primary Zone</span>
                </div>

                {/* Public Subnet A */}
                <div className="subnet-enclosure public-style">
                  <div className="subnet-tag-header">
                    <span>Public Subnet A (10.0.1.0/24)</span>
                    <span>IGW Route</span>
                  </div>
                  <div
                    className={`interactive-node ${selectedNodeId === 'alb-a' ? 'selected' : ''} ${
                      isNodeHighlighted('alb-a') ? 'highlighted' : ''
                    } ${isNodeDimmed('public') ? 'dimmed' : ''}`}
                    onClick={() => handleNodeClick('alb-a')}
                  >
                    <div className="node-icon-holder" style={{ color: 'var(--aws-blue-light)' }}>
                      <Scale size={24} />
                    </div>
                    <div className="node-main-title">ALB Endpoint (AZ-A)</div>
                    <div className="node-subtext">Public Ingress & SSL Offload</div>
                    <span className="node-badge-bottom">SG: Allow 80/443</span>
                  </div>
                </div>

                <div className={`arrow-divider ${isNodeHighlighted('alb-a') || isNodeHighlighted('ec2-1') ? 'active' : ''}`}>▼</div>

                {/* Private App Subnet A */}
                <div className="subnet-enclosure app-style">
                  <div className="subnet-tag-header">
                    <span>Private App Subnet A (10.0.2.0/24)</span>
                    <span>No Public IP</span>
                  </div>
                  <div
                    className={`interactive-node ${selectedNodeId === 'ec2-1' ? 'selected' : ''} ${
                      isNodeHighlighted('ec2-1') ? 'highlighted' : ''
                    } ${isNodeDimmed('app') ? 'dimmed' : ''}`}
                    onClick={() => handleNodeClick('ec2-1')}
                  >
                    <div className="node-icon-holder" style={{ color: 'var(--aws-orange)' }}>
                      <Server size={24} />
                    </div>
                    <div className="node-main-title">EC2 Web/App Server #1</div>
                    <div className="node-subtext">Business Logic & API Tier</div>
                    <span className="node-badge-bottom">SG: Allow from ALB ONLY</span>
                  </div>
                </div>

                <div className={`arrow-divider ${isNodeHighlighted('ec2-1') || isNodeHighlighted('rds-primary') ? 'active' : ''}`}>▼</div>

                {/* Private DB Subnet A */}
                <div className="subnet-enclosure db-style">
                  <div className="subnet-tag-header">
                    <span>Private DB Subnet A (10.0.3.0/24)</span>
                    <span>Isolated DB Tier</span>
                  </div>
                  <div
                    className={`interactive-node ${selectedNodeId === 'rds-primary' ? 'selected' : ''} ${
                      isNodeHighlighted('rds-primary') ? 'highlighted' : ''
                    } ${isNodeDimmed('db') ? 'dimmed' : ''}`}
                    onClick={() => handleNodeClick('rds-primary')}
                  >
                    <div className="node-icon-holder" style={{ color: 'var(--aws-green-light)' }}>
                      <Database size={24} />
                    </div>
                    <div className="node-main-title">Amazon RDS MySQL Primary</div>
                    <div className="node-subtext">Read/Write Master (Active)</div>
                    <span className="node-badge-bottom">SG: Port 3306 from EC2</span>
                  </div>
                </div>

              </div>

              {/* AZ-B Column */}
              <div className="az-box-column">
                <div className="az-col-header">
                  <span className="az-col-title">📍 Availability Zone B (AZ-B)</span>
                  <span className="node-badge-bottom">Standby / Redundant</span>
                </div>

                {/* Public Subnet B */}
                <div className="subnet-enclosure public-style">
                  <div className="subnet-tag-header">
                    <span>Public Subnet B (10.0.11.0/24)</span>
                    <span>IGW Route</span>
                  </div>
                  <div
                    className={`interactive-node ${selectedNodeId === 'alb-b' ? 'selected' : ''} ${
                      isNodeHighlighted('alb-b') ? 'highlighted' : ''
                    } ${isNodeDimmed('public') ? 'dimmed' : ''}`}
                    onClick={() => handleNodeClick('alb-b')}
                  >
                    <div className="node-icon-holder" style={{ color: 'var(--aws-blue-light)' }}>
                      <Scale size={24} />
                    </div>
                    <div className="node-main-title">ALB Endpoint (AZ-B)</div>
                    <div className="node-subtext">Public Ingress & Multi-AZ</div>
                    <span className="node-badge-bottom">SG: Allow 80/443</span>
                  </div>
                </div>

                <div className={`arrow-divider ${isNodeHighlighted('alb-b') || isNodeHighlighted('ec2-2') ? 'active' : ''}`}>▼</div>

                {/* Private App Subnet B */}
                <div className="subnet-enclosure app-style">
                  <div className="subnet-tag-header">
                    <span>Private App Subnet B (10.0.12.0/24)</span>
                    <span>No Public IP</span>
                  </div>
                  <div
                    className={`interactive-node ${selectedNodeId === 'ec2-2' ? 'selected' : ''} ${
                      isNodeHighlighted('ec2-2') ? 'highlighted' : ''
                    } ${isNodeDimmed('app') ? 'dimmed' : ''}`}
                    onClick={() => handleNodeClick('ec2-2')}
                  >
                    <div className="node-icon-holder" style={{ color: 'var(--aws-orange)' }}>
                      <Server size={24} />
                    </div>
                    <div className="node-main-title">EC2 Web/App Server #2</div>
                    <div className="node-subtext">Business Logic & API Tier</div>
                    <span className="node-badge-bottom">SG: Allow from ALB ONLY</span>
                  </div>
                </div>

                <div className={`arrow-divider ${isNodeHighlighted('ec2-2') || isNodeHighlighted('rds-standby') ? 'active' : ''}`}>▼</div>

                {/* Private DB Subnet B */}
                <div className="subnet-enclosure db-style">
                  <div className="subnet-tag-header">
                    <span>Private DB Subnet B (10.0.13.0/24)</span>
                    <span>Isolated DB Tier</span>
                  </div>
                  <div
                    className={`interactive-node ${selectedNodeId === 'rds-standby' ? 'selected' : ''} ${
                      isNodeHighlighted('rds-standby') ? 'highlighted' : ''
                    } ${isNodeDimmed('db') ? 'dimmed' : ''}`}
                    onClick={() => handleNodeClick('rds-standby')}
                  >
                    <div className="node-icon-holder" style={{ color: 'var(--aws-green-light)' }}>
                      <Database size={24} />
                    </div>
                    <div className="node-main-title">RDS MySQL Standby</div>
                    <div className="node-subtext">Synchronous Standby (Passive)</div>
                    <span className="node-badge-bottom">Auto-Failover Replica</span>
                  </div>
                </div>

              </div>

            </div>

            {/* Synchronous Replication Bar */}
            <div className="db-sync-strip">
              <Zap size={16} />
              <span>Synchronous Block-Level Database Replication & Automatic Multi-AZ Failover (AZ-A ⟷ AZ-B)</span>
            </div>

            {/* Auto Scaling Group Wrapper Callout */}
            <div className="asg-banner-wrap">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <TrendingUp size={18} color="var(--aws-orange)" />
                <span style={{ fontSize: '0.86rem', color: '#fff', fontWeight: 600 }}>
                  EC2 Auto Scaling Group (Multi-AZ)
                </span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  — Dynamically provisions compute capacity across AZ-A &amp; AZ-B based on CloudWatch alarms.
                </span>
              </div>
              <button
                className="filter-chip-btn"
                style={{ padding: '3px 10px', fontSize: '0.75rem' }}
                onClick={() => handleNodeClick('asg')}
              >
                Inspect ASG
              </button>
            </div>

          </div>

          {/* Supporting Services Dock */}
          <div className="support-dock-wrap">
            <div className="dock-header-text">
              <Info size={16} />
              <span>Supporting & Operations Services</span>
            </div>
            <div className="dock-items-grid">
              {[
                { id: 'nat-gw', icon: Wifi, title: 'NAT Gateway', tier: 'support' },
                { id: 'iam-role', icon: Key, title: 'IAM Roles (Least-Privilege)', tier: 'support' },
                { id: 'cloudwatch', icon: Activity, title: 'Amazon CloudWatch', tier: 'support' },
                { id: 'cloudtrail', icon: FileText, title: 'AWS CloudTrail Audits', tier: 'support' },
                { id: 'aws-backup', icon: HardDrive, title: 'AWS Backup Manager', tier: 'support' }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className={`support-pill-node ${selectedNodeId === item.id ? 'selected' : ''} ${
                      isNodeDimmed(item.tier) ? 'dimmed' : ''
                    }`}
                    onClick={() => handleNodeClick(item.id)}
                  >
                    <Icon size={18} color="var(--aws-orange)" />
                    <span className="support-label-bold">{item.title}</span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Component Inspector Panel */}
        {selectedNodeData && (
          <div className="inspector-card-open">
            <div className="inspector-top-row">
              <div className="inspector-title-text">
                <Info size={20} color="var(--aws-orange)" />
                <span>{selectedNodeData.title}</span>
              </div>
              <button
                className="inspector-close-x"
                onClick={() => onSelectNode(null)}
                title="Close Inspector"
              >
                <X size={20} />
              </button>
            </div>
            <div className="inspector-fields-grid">
              <div className="inspector-box-item">
                <div className="inspector-lbl">Category</div>
                <div className="inspector-val">{selectedNodeData.category}</div>
              </div>
              <div className="inspector-box-item">
                <div className="inspector-lbl">Architecture Tier</div>
                <div className="inspector-val">{selectedNodeData.tier}</div>
              </div>
              <div className="inspector-box-item">
                <div className="inspector-lbl">Subnet / Location</div>
                <div className="inspector-val">{selectedNodeData.subnet}</div>
              </div>
              <div className="inspector-box-item">
                <div className="inspector-lbl">Security Group Rules</div>
                <div className="inspector-val">{selectedNodeData.sg}</div>
              </div>
              <div className="inspector-box-item">
                <div className="inspector-lbl">Port(s)</div>
                <div className="inspector-val">{selectedNodeData.ports}</div>
              </div>
              <div className="inspector-box-item" style={{ gridColumn: '1 / -1' }}>
                <div className="inspector-lbl">Architectural Role & Description</div>
                <div className="inspector-val">{selectedNodeData.role}</div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
