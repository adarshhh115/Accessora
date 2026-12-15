import React from 'react';
import { usePreferences, TEXT_SIZES, PROFILE_OPTIONS } from '../context/PreferencesContext';
import { useAnnouncer } from '../context/AnnouncerContext';
import { useSpeech } from '../hooks/useSpeech';
import { Button } from './Button';

export function AccessibilityControls({ showReset = false, onReadPage }) {
  const {
    preferences,
    updatePreference,
    increaseTextSize,
    decreaseTextSize,
    applyProfileDefaults,
    resetPreferences,
  } = usePreferences();
  const { announce } = useAnnouncer();
  const { supported, speaking, speak, stop } = useSpeech();

  const toggleProfile = (profileId) => {
    const exists = preferences.profiles.includes(profileId);
    const next = exists
      ? preferences.profiles.filter((id) => id !== profileId)
      : [...preferences.profiles, profileId];
    applyProfileDefaults(next);
    announce('Accessibility profile updated', true);
  };

  const handleRead = () => {
    if (onReadPage) {
      onReadPage();
      return;
    }
    const main = document.getElementById('main-content');
    const text = main ? main.innerText : document.body.innerText;
    const ok = speak(text.slice(0, 2500), preferences.ttsRate);
    if (!ok) {
      announce('Text-to-speech is not supported in this browser.', true);
    }
  };

  return (
    <div className="stack">
      {/* Text Size */}
      <section aria-labelledby="a11y-text-size-heading">
        <h3 id="a11y-text-size-heading" style={{ marginBottom: '0.5rem' }}>
          Text Size ({preferences.textSize}%)
        </h3>
        <div className="flex-row">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              decreaseTextSize();
              announce('Text size decreased');
            }}
            disabled={preferences.textSize === TEXT_SIZES[0]}
            aria-label="Decrease text size (A-)"
          >
            A-
          </Button>
          {TEXT_SIZES.map((sz) => (
            <Button
              key={sz}
              variant={preferences.textSize === sz ? 'primary' : 'secondary'}
              size="sm"
              aria-pressed={preferences.textSize === sz}
              onClick={() => {
                updatePreference('textSize', sz);
                announce(`Text size set to ${sz}%`);
              }}
            >
              {sz}%
            </Button>
          ))}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              increaseTextSize();
              announce('Text size increased');
            }}
            disabled={preferences.textSize === TEXT_SIZES[TEXT_SIZES.length - 1]}
            aria-label="Increase text size (A+)"
          >
            A+
          </Button>
        </div>
      </section>

      {/* Contrast */}
      <section aria-labelledby="a11y-contrast-heading">
        <h3 id="a11y-contrast-heading" style={{ marginBottom: '0.5rem' }}>
          Contrast Theme
        </h3>
        <div className="flex-row">
          {[
            { id: 'default', label: 'Default Light' },
            { id: 'high', label: 'High Contrast' },
            { id: 'dark-navy', label: 'Dark Navy' },
          ].map((mode) => (
            <Button
              key={mode.id}
              variant={preferences.contrast === mode.id ? 'primary' : 'secondary'}
              size="sm"
              aria-pressed={preferences.contrast === mode.id}
              onClick={() => {
                updatePreference('contrast', mode.id);
                announce(`Contrast set to ${mode.label}`);
              }}
            >
              {mode.label}
            </Button>
          ))}
        </div>
      </section>

      {/* Toggles */}
      <section aria-labelledby="a11y-toggles-heading">
        <h3 id="a11y-toggles-heading" style={{ marginBottom: '0.5rem' }}>
          Display &amp; Interaction
        </h3>
        <div className="stack" style={{ gap: '0.55rem' }}>
          {[
            { key: 'dyslexiaFont', label: 'Dyslexia-friendly font (Verdana + extra spacing)' },
            { key: 'reduceMotion', label: 'Reduce motion & animations' },
            { key: 'captionsAlways', label: 'Always show captions & transcripts' },
            { key: 'audioDescriptions', label: 'Audio descriptions ON' },
            { key: 'simpleMode', label: 'Simple language & step-by-step mode' },
            { key: 'largeTargets', label: 'Large click targets (48px+)' },
            { key: 'strongFocus', label: 'Strongest focus rings' },
            { key: 'keyboardShortcuts', label: 'Enable keyboard shortcuts' },
          ].map((item) => (
            <label key={item.key} className="checkbox-card">
              <input
                type="checkbox"
                checked={Boolean(preferences[item.key])}
                onChange={(e) => {
                  updatePreference(item.key, e.target.checked);
                  announce(`${item.label} ${e.target.checked ? 'enabled' : 'disabled'}`);
                }}
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </section>

      {/* Text-to-Speech */}
      <section aria-labelledby="a11y-tts-heading">
        <h3 id="a11y-tts-heading" style={{ marginBottom: '0.5rem' }}>
          Text-to-Speech (Read Aloud)
        </h3>
        {!supported ? (
          <p className="badge badge-warning" role="status">
            Web Speech API is not supported in this browser. Visual captions and transcripts remain available.
          </p>
        ) : (
          <div className="stack" style={{ gap: '0.75rem' }}>
            <label className="checkbox-card">
              <input
                type="checkbox"
                checked={Boolean(preferences.ttsEnabled)}
                onChange={(e) => updatePreference('ttsEnabled', e.target.checked)}
              />
              <span>Enable Text-to-Speech narration</span>
            </label>
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="tts-rate-slider">
                Speech speed: {Number(preferences.ttsRate).toFixed(1)}x
              </label>
              <input
                id="tts-rate-slider"
                type="range"
                min="0.7"
                max="1.5"
                step="0.1"
                value={preferences.ttsRate}
                onChange={(e) => updatePreference('ttsRate', parseFloat(e.target.value))}
              />
            </div>
            <div className="flex-row">
              <Button variant="primary" size="sm" onClick={handleRead}>
                Read this page
              </Button>
              <Button variant="secondary" size="sm" onClick={stop} disabled={!speaking}>
                Stop reading
              </Button>
            </div>
          </div>
        )}
      </section>

      {/* Disability Profiles */}
      <section aria-labelledby="a11y-profiles-heading">
        <h3 id="a11y-profiles-heading" style={{ marginBottom: '0.5rem' }}>
          Learning &amp; Accessibility Profile
        </h3>
        <div className="stack" style={{ gap: '0.5rem' }}>
          {PROFILE_OPTIONS.map((opt) => (
            <label key={opt.id} className="checkbox-card">
              <input
                type="checkbox"
                checked={preferences.profiles.includes(opt.id)}
                onChange={() => toggleProfile(opt.id)}
              />
              <div>
                <strong>{opt.label}</strong>
                <div className="muted" style={{ fontSize: '0.88rem' }}>
                  {opt.description}
                </div>
              </div>
            </label>
          ))}
        </div>
      </section>

      {showReset && (
        <div>
          <Button
            variant="danger"
            onClick={() => {
              resetPreferences();
              announce('Accessibility settings reset to defaults', true);
            }}
          >
            Reset accessibility settings to defaults
          </Button>
        </div>
      )}
    </div>
  );
}
