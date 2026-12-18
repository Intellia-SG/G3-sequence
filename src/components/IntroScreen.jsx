import { stopNarration } from '../utils/audio';

const JOURNEY_PHASES = [
  { id: 'wonder', icon: '🔍', label: 'Wonder', desc: 'Spark curiosity', color: 'rgba(124, 92, 191, 0.35)' },
  { id: 'story', icon: '📖', label: 'Story', desc: '5 real-world tales', color: 'rgba(63, 81, 181, 0.35)' },
  { id: 'simulate', icon: '🧪', label: 'Simulate', desc: '5 interactive labs', color: 'rgba(0, 188, 212, 0.3)' },
  { id: 'play', icon: '🎮', label: 'Practice', desc: '10 worlds & challenges', color: 'rgba(103, 58, 183, 0.35)' },
  { id: 'reflect', icon: '📓', label: 'Reflect', desc: 'Review & scorecard', color: 'rgba(255, 193, 7, 0.25)' },
];

const FEATURE_PILLS = [
  { icon: '🎯', label: '100 Questions' },
  { icon: '🔢', label: 'Real-World Labs' },
  { icon: '✨', label: 'Badges & XP' },
];

export default function IntroScreen({ onStart, onSelectPhase }) {
  const handleStart = () => {
    stopNarration();
    onStart();
  };

  const handlePickPhase = (phaseId) => {
    stopNarration();
    if (onSelectPhase) {
      onSelectPhase(phaseId);
    } else {
      onStart();
    }
  };

  return (
    <div className="intro-screen">
      <div className="intro-badge">
        ✨ Curriculum · Number Patterns &amp; Sequences · Grade 3
      </div>

      <h1 className="intro-title">
        <span className="intro-title-accent">Number Patterns</span>{' '}
        <span className="intro-title-main">&amp; Sequences</span>
      </h1>

      <div className="intro-tagline">
        SequenceQuest · Master Counting by 2s, 5s, 10s, 100s &amp; 1,000s
      </div>

      <div className="intro-mascot-row">
        <div className="intro-mascot-avatar">🦁</div>
        <div className="intro-mascot-speech">
          <span>Ready to crack the number pattern code?</span>
          <span className="intro-speech-blocks" aria-hidden="true">
            <span className="speech-block" style={{ background: '#ffb74d' }} />
            <span className="speech-block" style={{ background: '#9575cd' }} />
            <span className="speech-block" style={{ background: '#4fc3f7' }} />
          </span>
        </div>
      </div>

      <p className="intro-subtitle">
        Join <strong>John, Sarah, Mike, Aisha &amp; Luca</strong> on an adventure to master ascending and descending patterns through real-world stories, interactive labs, and 100 fun challenges!
      </p>

      <div className="journey-card">
        <div className="journey-card-header">
          YOUR LEARNING JOURNEY · CLICK ANY PHASE TO START
        </div>

        <div className="journey-card-rows">
          <div className="journey-card-row">
            {JOURNEY_PHASES.slice(0, 3).map((phase, i) => (
              <div key={phase.id} className="journey-card-step-wrap">
                <button
                  type="button"
                  className="journey-card-item"
                  onClick={() => handlePickPhase(phase.id)}
                >
                  <div className="journey-card-icon" style={{ background: phase.color }}>
                    {phase.icon}
                  </div>
                  <div className="journey-card-text">
                    <div className="journey-card-label">{phase.label}</div>
                    <div className="journey-card-desc">{phase.desc}</div>
                  </div>
                </button>
                {i < 2 && <span className="journey-card-arrow">→</span>}
              </div>
            ))}
          </div>

          <div className="journey-card-row">
            {JOURNEY_PHASES.slice(3).map((phase, i) => (
              <div key={phase.id} className="journey-card-step-wrap">
                <button
                  type="button"
                  className="journey-card-item"
                  onClick={() => handlePickPhase(phase.id)}
                >
                  <div className="journey-card-icon" style={{ background: phase.color }}>
                    {phase.icon}
                  </div>
                  <div className="journey-card-text">
                    <div className="journey-card-label">{phase.label}</div>
                    <div className="journey-card-desc">{phase.desc}</div>
                  </div>
                </button>
                {i === 0 && <span className="journey-card-arrow">→</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      <button className="btn btn-primary btn-lg intro-cta-btn" onClick={handleStart}>
        🚀 Begin Your Journey!
      </button>

      <div className="intro-features-row">
        {FEATURE_PILLS.map((f, idx) => (
          <div key={idx} className="intro-feature-card">
            <div className="intro-feature-icon">{f.icon}</div>
            <div className="intro-feature-label">{f.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
