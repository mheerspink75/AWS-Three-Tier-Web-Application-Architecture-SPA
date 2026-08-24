import React from 'react';
import { Cloud } from 'lucide-react';

export default function Navbar({ activeSection }) {
  const navItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'architecture', label: 'Multi-AZ Blueprint' },
    { id: 'traffic-flow', label: 'Traffic Flow' },
    { id: 'services', label: 'Services Catalog' },
    { id: 'security', label: 'Security Design' },
    { id: 'monitoring', label: 'Monitoring & Ops' },
    { id: 'conclusion', label: 'Conclusion' }
  ];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="navbar-root">
      <div className="navbar-container">
        <div className="brand-badge" onClick={() => scrollTo('hero')}>
          <div className="brand-logo-icon">
            <Cloud size={20} />
          </div>
          <div>
            AWS <span>3-Tier</span> React SPA
          </div>
        </div>

        <ul className="nav-links-list">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                className={`nav-link-btn ${activeSection === item.id ? 'active' : ''}`}
                onClick={() => scrollTo(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-live-pill">
          <span className="live-dot"></span>
          <span>Multi-AZ Live</span>
        </div>
      </div>
    </nav>
  );
}
