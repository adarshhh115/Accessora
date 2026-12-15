import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePreferences, PROFILE_OPTIONS, TEXT_SIZES } from '../context/PreferencesContext';
import { useAnnouncer } from '../context/AnnouncerContext';
import { Stepper } from '../components/Stepper';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

const STEPS = ['Welcome', 'Your Needs', 'Display & Audio', 'Review'];

export function OnboardingPage() {
  const { preferences, updatePreference, updatePreferences, applyProfileDefaults } = usePreferences();
  const { announce } = useAnnouncer();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [name, setName] = useState(preferences.name || '');
  const [selectedProfiles, setSelectedProfiles] = useState(preferences.profiles || []);
  const [error, setError] = useState('');

  const toggleProfile = (id) => {
    const next = selectedProfiles.includes(id)
      ? selectedProfiles.filter((p) => p !== id)
      : [...selectedProfiles, id];
    setSelectedProfiles(next);
    applyProfileDefaults(next);
    announce('Profile preference applied');
  };

  const handleNext = () => {
    if (step === 0) {
      if (!name.trim()) {
        setError('Please enter your name so we can personalize your dashboard.');
        announce('Name is required');
        return;
      }
      setError('');
      updatePreference('name', name.trim());
    }
    if (step < STEPS.length - 1) {
      setStep((s) => s + 1);
      announce(`Moved to step ${step + 2}: ${STEPS[step + 1]}`);
    } else {
      updatePreferences({ name: name.trim() || 'Designer', onboardingCompleted: true });
      announce('Onboarding complete! Welcome to your dashboard.', true);
      navigate('/dashboard');
    }
  };

  const handleSkip = () => {
    updatePreferences({
      name: name.trim() || preferences.name || 'Designer',
      onboardingCompleted: true,
    });
    announce('Skipped onboarding', true);
    navigate('/dashboard');
  };

  return (
    <div className="stack" style={{ maxWidth: '760px', margin: '0 auto' }}>
      <div className="page-header flex-between">
        <div>
          <h1 tabIndex={-1}>Welcome to Inclusive Pathways</h1>
          <p className="lead">Let’s tailor the course and editor to fit how you learn best.</p>
        </div>
        <Button variant="secondary" size="sm" onClick={handleSkip}>
          Skip setup
        </Button>
      </div>

      <Stepper steps={STEPS} currentStep={step} />

      <Card>
        {step === 0 && (
          <div className="stack">
            <h2>Step 1: What should we call you?</h2>
            <div className="field">
              <label htmlFor="onboarding-name">Your Name (required)</label>
              <input
                id="onboarding-name"
                type="text"
                className="input"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'onboarding-name-error' : undefined}
                placeholder="e.g. Alex"
              />
              {error && (
                <p id="onboarding-name-error" className="error-text" role="alert">
                  {error}
                </p>
              )}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="stack">
            <h2>Step 2: Select any accessibility or learning needs</h2>
            <p className="muted" style={{ marginTop: 0 }}>
              Select one or more options. Settings apply immediately and can be changed anytime.
            </p>
            <div className="stack" style={{ gap: '0.65rem' }}>
              {PROFILE_OPTIONS.map((opt) => (
                <label key={opt.id} className="checkbox-card">
                  <input
                    type="checkbox"
                    checked={selectedProfiles.includes(opt.id)}
                    onChange={() => toggleProfile(opt.id)}
                  />
                  <div>
                    <strong>{opt.label}</strong>
                    <div className="muted" style={{ fontSize: '0.9rem' }}>
                      {opt.description}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="stack">
            <h2>Step 3: Display &amp; Audio Preview</h2>
            <p className="muted" style={{ marginTop: 0 }}>
              Test these controls right now—the page updates live.
            </p>
            <div>
              <strong style={{ display: 'block', marginBottom: '0.4rem' }}>
                Text Size ({preferences.textSize}%)
              </strong>
              <div className="flex-row">
                {TEXT_SIZES.map((sz) => (
                  <Button
                    key={sz}
                    variant={preferences.textSize === sz ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => updatePreference('textSize', sz)}
                  >
                    {sz}%
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <strong style={{ display: 'block', marginBottom: '0.4rem' }}>Contrast Theme</strong>
              <div className="flex-row">
                {[
                  { id: 'default', label: 'Default' },
                  { id: 'high', label: 'High Contrast' },
                  { id: 'dark-navy', label: 'Dark Navy' },
                ].map((m) => (
                  <Button
                    key={m.id}
                    variant={preferences.contrast === m.id ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => updatePreference('contrast', m.id)}
                  >
                    {m.label}
                  </Button>
                ))}
              </div>
            </div>

            <label className="checkbox-card">
              <input
                type="checkbox"
                checked={Boolean(preferences.dyslexiaFont)}
                onChange={(e) => updatePreference('dyslexiaFont', e.target.checked)}
              />
              <span>Dyslexia-friendly font (Verdana + extra spacing)</span>
            </label>

            <label className="checkbox-card">
              <input
                type="checkbox"
                checked={Boolean(preferences.ttsEnabled)}
                onChange={(e) => updatePreference('ttsEnabled', e.target.checked)}
              />
              <span>Enable Text-to-Speech narration</span>
            </label>
          </div>
        )}

        {step === 3 && (
          <div className="stack">
            <h2>Step 4: Review &amp; Finish</h2>
            <p>
              <strong>Name:</strong> {name.trim() || 'Designer'}
            </p>
            <p>
              <strong>Selected Profiles:</strong>{' '}
              {selectedProfiles.length > 0 ? selectedProfiles.join(', ') : 'Standard defaults'}
            </p>
            <p>
              <strong>Text Size:</strong> {preferences.textSize}% • <strong>Contrast:</strong>{' '}
              {preferences.contrast}
            </p>
            <p className="muted">
              You can adjust any of these anytime using the floating Accessibility button or Settings page.
            </p>
          </div>
        )}

        <div className="flex-between" style={{ marginTop: '1.5rem' }}>
          <Button
            variant="secondary"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
          >
            Back
          </Button>
          <Button variant="primary" onClick={handleNext}>
            {step === STEPS.length - 1 ? 'Finish & Go to Dashboard' : 'Next'}
          </Button>
        </div>
      </Card>
    </div>
  );
}
