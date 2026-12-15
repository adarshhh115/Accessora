import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { usePreferences } from '../context/PreferencesContext';
import { useSpeech } from '../hooks/useSpeech';

export function VideoSimulator({ slides = [], title = 'Lesson Walkthrough' }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const { preferences } = usePreferences();
  const { supported, speak, stop } = useSpeech();

  const current = slides[index] || { slideTitle: '', slideVisualText: '', line: '' };

  useEffect(() => {
    setIndex(0);
    setPlaying(false);
    stop();
  }, [title, stop]);

  useEffect(() => {
    if (!playing) return undefined;
    if (preferences.ttsEnabled && supported && current.line) {
      speak(current.line, preferences.ttsRate);
    }
    const timer = window.setInterval(() => {
      setIndex((prev) => {
        if (prev + 1 >= slides.length) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 5500);
    return () => window.clearInterval(timer);
  }, [playing, index, slides.length, preferences.ttsEnabled, preferences.ttsRate, supported, current.line, speak]);

  const handleKeyDown = (e) => {
    if (e.key === ' ') {
      e.preventDefault();
      setPlaying((p) => !p);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setIndex((i) => Math.min(slides.length - 1, i + 1));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setIndex((i) => Math.max(0, i - 1));
    }
  };

  return (
    <section
      aria-label={`${title} simulated video lesson`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="card stack"
    >
      <div className="flex-between">
        <h3 style={{ margin: 0 }}>Interactive Slide Player</h3>
        <span className="badge">
          Slide {index + 1} of {slides.length}
        </span>
      </div>

      <div className="video-stage" aria-live="off">
        <div style={{ fontSize: '0.95rem', color: '#F5B700', fontWeight: 700, marginBottom: '0.5rem' }}>
          {current.slideTitle}
        </div>
        <div style={{ fontSize: '1.5rem', fontWeight: 800, maxWidth: '28ch' }}>
          {current.slideVisualText}
        </div>
      </div>

      {/* Live Captions */}
      <div className="caption-bar" role="region" aria-label="Live captions">
        {current.line}
      </div>

      <div className="flex-row">
        <Button
          variant="primary"
          size="sm"
          onClick={() => {
            if (playing) {
              setPlaying(false);
              stop();
            } else {
              setPlaying(true);
            }
          }}
        >
          {playing ? 'Pause' : 'Play'}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
          disabled={index === 0}
        >
          Previous slide
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setIndex((i) => Math.min(slides.length - 1, i + 1))}
          disabled={index >= slides.length - 1}
        >
          Next slide
        </Button>
        {supported && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => speak(current.line, preferences.ttsRate)}
          >
            Read slide aloud
          </Button>
        )}
      </div>

      <div>
        <h4 style={{ marginBottom: '0.5rem' }}>Transcript</h4>
        <div className="transcript-list" role="region" aria-label="Lesson transcript">
          {slides.map((s, idx) => (
            <div
              key={s.slideTitle}
              className={`transcript-line ${idx === index ? 'is-active' : ''}`}
            >
              <strong>{s.slideTitle}:</strong> {s.line}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
