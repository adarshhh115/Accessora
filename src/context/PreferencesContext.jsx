import React, { createContext, useContext, useEffect, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export const TEXT_SIZES = ['100', '125', '150', '200'];

export const PROFILE_OPTIONS = [
  {
    id: 'blind',
    label: 'Blind or low vision',
    description: 'Turns on audio descriptions, auto-read, larger text, and strongest focus rings.',
  },
  {
    id: 'deaf',
    label: 'Deaf or hard of hearing',
    description: 'Shows captions and transcripts always, plus visual step cards and visual feedback.',
  },
  {
    id: 'mobility',
    label: 'Mobility or motor',
    description: 'Enables 48px+ click targets, keyboard shortcuts, and button-based controls.',
  },
  {
    id: 'learning',
    label: 'Learning or cognitive (dyslexia, ADHD, etc.)',
    description: 'Enables simple mode, step-by-step view, generous spacing, and plain summaries.',
  },
  {
    id: 'other',
    label: 'Other / prefer not to say',
    description: 'Uses standard accessible defaults that you can customize anytime.',
  },
];

export const DEFAULT_PREFERENCES = {
  name: '',
  profiles: [],
  textSize: '100',
  contrast: 'default',
  dyslexiaFont: false,
  reduceMotion: false,
  ttsEnabled: false,
  ttsRate: 1,
  audioDescriptions: false,
  autoRead: false,
  captionsAlways: false,
  simpleMode: false,
  strongFocus: false,
  largeTargets: false,
  generousSpacing: false,
  keyboardShortcuts: true,
  onboardingCompleted: false,
};

function getInitialPreferences() {
  try {
    const saved = window.localStorage.getItem('ip_preferences');
    if (saved) {
      return { ...DEFAULT_PREFERENCES, ...JSON.parse(saved) };
    }
  } catch {
    // Ignore storage errors
  }
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const prefersMoreContrast =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-contrast: more)').matches;

  return {
    ...DEFAULT_PREFERENCES,
    reduceMotion: Boolean(prefersReducedMotion),
    contrast: prefersMoreContrast ? 'high' : 'default',
  };
}

const PreferencesContext = createContext(null);

export function PreferencesProvider({ children }) {
  const [preferences, setPreferences] = useLocalStorage('ip_preferences', getInitialPreferences());

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-text-size', preferences.textSize || '100');
    root.setAttribute('data-contrast', preferences.contrast || 'default');
    root.setAttribute('data-dyslexia', String(Boolean(preferences.dyslexiaFont)));
    root.setAttribute('data-reduce-motion', String(Boolean(preferences.reduceMotion)));
    root.setAttribute('data-strong-focus', String(Boolean(preferences.strongFocus)));
    root.setAttribute('data-large-targets', String(Boolean(preferences.largeTargets)));
    root.setAttribute('data-generous-spacing', String(Boolean(preferences.generousSpacing)));
  }, [preferences]);

  const updatePreference = useCallback(
    (key, value) => {
      setPreferences((prev) => ({ ...prev, [key]: value }));
    },
    [setPreferences]
  );

  const updatePreferences = useCallback(
    (patch) => {
      setPreferences((prev) => ({ ...prev, ...patch }));
    },
    [setPreferences]
  );

  const increaseTextSize = useCallback(() => {
    setPreferences((prev) => {
      const idx = TEXT_SIZES.indexOf(prev.textSize || '100');
      const next = TEXT_SIZES[Math.min(TEXT_SIZES.length - 1, idx + 1)];
      return { ...prev, textSize: next };
    });
  }, [setPreferences]);

  const decreaseTextSize = useCallback(() => {
    setPreferences((prev) => {
      const idx = TEXT_SIZES.indexOf(prev.textSize || '100');
      const next = TEXT_SIZES[Math.max(0, idx - 1)];
      return { ...prev, textSize: next };
    });
  }, [setPreferences]);

  const applyProfileDefaults = useCallback(
    (selectedProfiles) => {
      const hasBlind = selectedProfiles.includes('blind');
      const hasDeaf = selectedProfiles.includes('deaf');
      const hasMobility = selectedProfiles.includes('mobility');
      const hasLearning = selectedProfiles.includes('learning');

      setPreferences((prev) => ({
        ...prev,
        profiles: selectedProfiles,
        audioDescriptions: hasBlind ? true : prev.audioDescriptions,
        autoRead: hasBlind ? true : prev.autoRead,
        ttsEnabled: hasBlind ? true : prev.ttsEnabled,
        textSize: hasBlind && prev.textSize === '100' ? '125' : prev.textSize,
        strongFocus: hasBlind ? true : prev.strongFocus,
        captionsAlways: hasDeaf ? true : prev.captionsAlways,
        largeTargets: hasMobility ? true : prev.largeTargets,
        keyboardShortcuts: hasMobility ? true : prev.keyboardShortcuts,
        simpleMode: hasLearning ? true : prev.simpleMode,
        generousSpacing: hasLearning ? true : prev.generousSpacing,
      }));
    },
    [setPreferences]
  );

  const resetPreferences = useCallback(() => {
    setPreferences(DEFAULT_PREFERENCES);
  }, [setPreferences]);

  return (
    <PreferencesContext.Provider
      value={{
        preferences,
        updatePreference,
        updatePreferences,
        increaseTextSize,
        decreaseTextSize,
        applyProfileDefaults,
        resetPreferences,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error('usePreferences must be used within PreferencesProvider');
  return ctx;
}
