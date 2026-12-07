import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { Bank as Landmark } from '@phosphor-icons/react/dist/csr/Bank';
import { Binoculars as Telescope } from '@phosphor-icons/react/dist/csr/Binoculars';
import { BookOpen } from '@phosphor-icons/react/dist/csr/BookOpen';
import { Eye } from '@phosphor-icons/react/dist/csr/Eye';
import { GameController as Gamepad2 } from '@phosphor-icons/react/dist/csr/GameController';
import { Lightning as Zap } from '@phosphor-icons/react/dist/csr/Lightning';
import { Moon } from '@phosphor-icons/react/dist/csr/Moon';
import { Planet as Orbit } from '@phosphor-icons/react/dist/csr/Planet';
import { Ruler } from '@phosphor-icons/react/dist/csr/Ruler';
import { Scroll as ScrollText } from '@phosphor-icons/react/dist/csr/Scroll';
import { Sparkle as Sparkles } from '@phosphor-icons/react/dist/csr/Sparkle';
import { SunHorizon as Sunrise } from '@phosphor-icons/react/dist/csr/SunHorizon';
import '../styles/OnboardingTour.css';
import { KEYS, writeValue } from '../utils/storage';

/**
 * OnboardingTour Component
 *
 * A 5-step guided first-run experience for new users:
 * 1. Welcome & Philosophy (sets the tone vs. boring edtech)
 * 2. Choose Your Domain (personalizes subject interest)
 * 3. Pick Your Learning Style (visual / textual / interactive)
 * 4. Set Your Daily Learning Intention (time & goal)
 * 5. Take Your First Daily Spark
 *
 * Stored in localStorage to never show twice.
 */

const ONBOARDING_KEY = KEYS.ONBOARDING_DONE;

/*
 * Through the registry, so the flag carries a version and a refused write is
 * reported rather than assumed. The raw write used to store the bare string
 * '1' while the read went through readValue, which worked only because a bare
 * primitive passes through the migration path unchanged.
 */
const markOnboardingComplete = () => {
  writeValue(ONBOARDING_KEY, true);
};

const STEPS = [
  {
    id: 'welcome',
    illustration: Orbit,
    title: 'Welcome to VELORA.',
    subtitle: 'This is not a boring education app.',
    body: 'VELORA is a living intellectual cosmos. You don\'t passively watch videos here. You explore, discover, and synthesize ideas across physics, philosophy, and history. Expect to feel genuinely absorbed.',
    cta: 'I\'m ready →'
  },
  {
    id: 'domain',
    illustration: Telescope,
    title: 'Which domain calls to you?',
    subtitle: 'Pick the universe you want to start exploring.',
    body: null,
    cta: 'Set My Domain →',
    options: [
      { id: 'physics', label: 'Astrophysics', icon: Moon, desc: 'Black holes, relativity, cosmology' },
      { id: 'philosophy', label: 'Philosophy', icon: Landmark, desc: 'Socrates, logic, epistemology' },
      { id: 'history', label: 'History', icon: ScrollText, desc: 'Civilizations, revolutions, ideas' },
      { id: 'mathematics', label: 'Mathematics', icon: Ruler, desc: 'Proofs, number theory, geometry' },
    ]
  },
  {
    id: 'style',
    illustration: Zap,
    title: 'How do you learn best?',
    subtitle: 'This is stored as your answer. Nothing is measured from it.',
    body: 'The app does not change how a lesson is written based on this yet. It is a preference you can edit or clear in Settings.',
    cta: 'Save this answer →',
    options: [
      { id: 'visual', label: 'Visual', icon: Eye, desc: 'Animated diagrams & canvas simulations' },
      { id: 'textual', label: 'Textual', icon: BookOpen, desc: 'Deep-read articles & paper distillations' },
      { id: 'interactive', label: 'Interactive', icon: Gamepad2, desc: 'Quizzes, flow games & debates' },
    ]
  },
  {
    id: 'intention',
    illustration: Sunrise,
    title: 'Set your daily learning intention.',
    subtitle: 'How much time do you want to spend exploring today?',
    body: 'VELORA doesn\'t reward streaks or punish misses. Learning is personal. This is your commitment to yourself.',
    cta: 'Lock In My Intention →',
    timeOptions: ['15 minutes', '30 minutes', '1 hour', 'As long as it takes']
  },
  {
    id: 'spark',
    illustration: Sparkles,
    title: 'You\'re ready to explore.',
    subtitle: 'Your intellectual cosmos awaits.',
    body: 'Every day VELORA surfaces a Daily Spark. A single question that opens an entire universe of thought. Your first one is waiting. Go discover something extraordinary.',
    cta: 'Enter the Cosmos →'
  }
];

OnboardingTour.propTypes = { onComplete: PropTypes.string, setSelectedSubject: PropTypes.shape({"setSelectedSubject": PropTypes.func}) };

function OnboardingTour({ onComplete, setSelectedSubject }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState(null);
  const [selectedTime, setSelectedTime] = useState('30 minutes');

  const step = STEPS[stepIdx];
  const isLast = stepIdx === STEPS.length - 1;

  const persistPreferences = (domain, style, time) => {
    try {
      writeValue(KEYS.ONBOARDING_PREFERENCES, { domain, style, time });
    } catch {
      // The flow remains usable if storage is unavailable.
    }
  };

  const handleNext = () => {
    if (step.id === 'domain' && selectedDomain) {
      setSelectedSubject?.(selectedDomain);
    }
    if (isLast) {
      persistPreferences(selectedDomain, selectedStyle, selectedTime);
      markOnboardingComplete();
      onComplete?.();
    } else {
      setStepIdx(prev => prev + 1);
    }
  };

  const canProceed = () => {
    if (step.id === 'domain') return !!selectedDomain;
    if (step.id === 'style') return !!selectedStyle;
    return true;
  };

  const progress = ((stepIdx + 1) / STEPS.length) * 100;

  const Illustration = step.illustration;

  return (
    <div data-testid="onboarding-tour" className="onboarding-overlay">
      <div className="onboarding-card">
        {/*
          The plate, the step's copy and the actions are three regions of one
          title card. The progress line and the counter are grouped with the
          copy rather than with the plate, because they describe where the
          reader is in the sequence, not what the step depicts.
        */}
        <div className="onboarding-illustration" data-testid="onboarding-illustration">
          <Illustration size={40} aria-hidden="true" />
        </div>

        <div className="onboarding-head">
          <div className="onboarding-step-counter">
            Step {stepIdx + 1} of {STEPS.length}
          </div>
          <div className="onboarding-progress-track">
            <div className="onboarding-progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        <div className="onboarding-content">
          <div className="onboarding-text-block">
            <h2 className="onboarding-title">{step.title}</h2>
            <p className="onboarding-subtitle">{step.subtitle}</p>
            {step.body && <p className="onboarding-body">{step.body}</p>}
          </div>

        {/* Domain Picker */}
        {step.id === 'domain' && (
          <div className="onboarding-options-grid">
            {step.options.map(({ id, label, desc, icon: OptionIcon }) => (
              <button
                key={id}
                className={`onboarding-option-card ${selectedDomain === id ? 'selected' : ''}`}
                 aria-pressed={selectedDomain === id}
                onClick={() => setSelectedDomain(id)}
              >
                <span className="opt-emoji"><OptionIcon size={22} aria-hidden="true" /></span>
                <span className="opt-label">{label}</span>
                <span className="opt-desc">{desc}</span>
              </button>
            ))}
          </div>
        )}

        {/* Learning Style Picker */}
        {step.id === 'style' && (
          <div className="onboarding-options-grid three-col">
            {step.options.map(({ id, label, desc, icon: OptionIcon }) => (
              <button
                key={id}
                className={`onboarding-option-card ${selectedStyle === id ? 'selected' : ''}`}
                 aria-pressed={selectedStyle === id}
                onClick={() => setSelectedStyle(id)}
              >
                <span className="opt-emoji"><OptionIcon size={22} aria-hidden="true" /></span>
                <span className="opt-label">{label}</span>
                <span className="opt-desc">{desc}</span>
              </button>
            ))}
          </div>
        )}

        {/* Time Intention Picker */}
        {step.id === 'intention' && (
          <div className="onboarding-time-options">
            {step.timeOptions.map(t => (
              <button
                key={t}
                 aria-pressed={selectedTime === t}
                className={`time-option-btn ${selectedTime === t ? 'selected' : ''}`}
                onClick={() => setSelectedTime(t)}
              >
                {t}
              </button>
            ))}
          </div>
        )}

        </div>

        <div className="onboarding-actions">
          <button
            className="onboarding-cta-btn"
            onClick={handleNext}
            disabled={!canProceed()}
          >
            {isLast && <Sparkles size={13} aria-hidden="true" style={{ verticalAlign: '-2px', marginRight: 5 }} />}{step.cta}
          </button>

          {stepIdx > 0 && !isLast && (
            <button
              className="onboarding-skip-link"
              onClick={() => { markOnboardingComplete(); onComplete?.(); }}
            >
              Skip setup
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default OnboardingTour;
