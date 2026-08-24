import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Overview from './components/Overview';
import MultiAzArchitecture from './components/MultiAzArchitecture';
import TrafficSimulator from './components/TrafficSimulator';
import ServicesCatalog from './components/ServicesCatalog';
import SecurityArchitecture from './components/SecurityArchitecture';
import MonitoringOps from './components/MonitoringOps';
import Conclusion from './components/Conclusion';
import Footer from './components/Footer';
import { trafficSteps } from './data/architectureData';

export default function App() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [activeSection, setActiveSection] = useState('overview');

  // Derive active nodes to highlight in the architecture blueprint based on current traffic step
  const activeHighlightNodes = trafficSteps[currentStepIndex]?.activeNodes || [];

  // Scrollspy effect
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['overview', 'architecture', 'traffic-flow', 'services', 'security', 'monitoring', 'conclusion'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-root">
      <Navbar activeSection={activeSection} />
      <Hero />

      <main className="main-content-wrapper">
        <Overview />
        <MultiAzArchitecture
          activeHighlightNodes={activeHighlightNodes}
          selectedNodeId={selectedNodeId}
          onSelectNode={setSelectedNodeId}
        />
        <TrafficSimulator
          currentStepIndex={currentStepIndex}
          onStepChange={setCurrentStepIndex}
        />
        <ServicesCatalog />
        <SecurityArchitecture />
        <MonitoringOps />
        <Conclusion />
      </main>

      <Footer />
    </div>
  );
}
