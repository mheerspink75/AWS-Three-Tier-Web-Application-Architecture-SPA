import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight, Activity } from 'lucide-react';
import { trafficSteps } from '../data/architectureData';

export default function TrafficSimulator({ currentStepIndex, onStepChange }) {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isPlaying) {
      interval = setInterval(() => {
        onStepChange((prev) => (prev < trafficSteps.length - 1 ? prev + 1 : 0));
      }, 2600);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, onStepChange]);

  const currentStep = trafficSteps[currentStepIndex];
  const progressPercent = ((currentStepIndex + 1) / trafficSteps.length) * 100;

  const handleNext = () => {
    setIsPlaying(false);
    onStepChange(currentStepIndex < trafficSteps.length - 1 ? currentStepIndex + 1 : 0);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    if (currentStepIndex > 0) {
      onStepChange(currentStepIndex - 1);
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    onStepChange(0);
  };

  const handlePillClick = (idx) => {
    setIsPlaying(false);
    onStepChange(idx);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <section id="traffic-flow" className="section-container">
      <div className="section-head">
        <span className="section-tagline">Step-by-Step Execution</span>
        <h2 className="section-heading">10-Step Request &amp; Traffic Flow Simulator</h2>
        <p className="section-description">
          Step through or auto-play the complete end-to-end request lifecycle from internet client to Route 53 DNS, ALB, EC2, Amazon RDS MySQL, and back.
        </p>
      </div>

      <div className="simulator-panel">
        {/* Controls Bar */}
        <div className="sim-nav-bar">
          <div className="sim-btn-cluster">
            <button className="btn-base btn-secondary-dark" onClick={handlePrev} disabled={currentStepIndex === 0}>
              <ChevronLeft size={16} /> Previous
            </button>
            <button className="btn-base btn-primary-aws" onClick={handleNext}>
              Next Step <ChevronRight size={16} />
            </button>
            <button
              className={`btn-base ${isPlaying ? 'btn-primary-aws' : 'btn-secondary-dark'}`}
              onClick={togglePlay}
            >
              {isPlaying ? (
                <>
                  <Pause size={16} /> Pause Simulator
                </>
              ) : (
                <>
                  <Play size={16} /> Auto-Play Flow
                </>
              )}
            </button>
          </div>

          <button className="btn-base btn-outline-clear" onClick={handleReset}>
            <RotateCcw size={16} /> Reset Flow
          </button>
        </div>

        {/* Animated Progress Track */}
        <div className="sim-track-bar">
          <div className="sim-fill-active" style={{ width: `${progressPercent}%` }}></div>
        </div>

        {/* Step Number Pills */}
        <div className="step-circles-row">
          {trafficSteps.map((s, idx) => (
            <button
              key={s.step}
              className={`step-circle-btn ${idx === currentStepIndex ? 'active' : ''} ${
                idx < currentStepIndex ? 'completed' : ''
              }`}
              onClick={() => handlePillClick(idx)}
              title={`Step ${s.step}: ${s.title}`}
            >
              {s.step}
            </button>
          ))}
        </div>

        {/* Active Step Spotlight Card */}
        <div className="step-spotlight-card">
          <div className="step-counter-box">{currentStep.step}</div>
          <div className="step-text-wrap">
            <h4>{currentStep.title}</h4>
            <p>{currentStep.desc}</p>
            <div className="step-chips-row">
              <span className="spec-chip">
                Tier: <strong>{currentStep.tierName}</strong>
              </span>
              <span className="spec-chip">
                Protocol: <strong>{currentStep.protocol}</strong>
              </span>
              <span className="spec-chip">
                Active Nodes: <strong>{currentStep.activeNodes.join(', ')}</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
