import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MODULES } from '../data/course';
import { usePreferences } from '../context/PreferencesContext';
import { useProgress } from '../context/ProgressContext';
import { useAnnouncer } from '../context/AnnouncerContext';
import { useSpeech } from '../hooks/useSpeech';
import { Tabs } from '../components/Tabs';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { VisualInstructionCard } from '../components/VisualInstructionCard';
import { VideoSimulator } from '../components/VideoSimulator';
import { Quiz } from '../components/Quiz';

function getDefaultMode(preferences) {
  if (preferences.audioDescriptions) return 'audio';
  if (preferences.captionsAlways) return 'captions';
  if (preferences.simpleMode) return 'steps';
  return 'read';
}

export function LessonPage() {
  const { moduleId } = useParams();
  const modIndex = MODULES.findIndex((m) => m.id === moduleId);
  const mod = MODULES[modIndex];

  const { preferences } = usePreferences();
  const { progress, toggleStepDone, saveQuizScore, completeLesson } = useProgress();
  const { announce } = useAnnouncer();
  const { supported, speaking, speak, stop } = useSpeech();

  const [mode, setMode] = useState(() => getDefaultMode(preferences));
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    setStepIdx(0);
    setMode(getDefaultMode(preferences));
    stop();
  }, [moduleId, preferences, stop]);

  useEffect(() => {
    if (mod && preferences.autoRead && supported) {
      const text = `${mod.title}. ${mod.goal}. ${mod.audioDescription}`;
      speak(text, preferences.ttsRate);
    }
  }, [mod, preferences.autoRead, preferences.ttsRate, supported, speak]);

  if (!mod) {
    return (
      <div className="stack">
        <h1 tabIndex={-1}>Module not found</h1>
        <Link to="/course" className="btn btn-primary">
          Back to Course Overview
        </Link>
      </div>
    );
  }

  const prevMod = modIndex > 0 ? MODULES[modIndex - 1] : null;
  const nextMod = modIndex < MODULES.length - 1 ? MODULES[modIndex + 1] : null;
  const completedSteps = progress.completedSteps[mod.id] || [];
  const isCompleted = progress.completedLessons.includes(mod.id);

  const handleListen = () => {
    if (!supported) {
      announce('Text-to-speech is not supported in this browser.', true);
      return;
    }
    const text = `${mod.title}. Goal: ${mod.goal}. ${mod.fullText.join(' ')}`;
    speak(text, preferences.ttsRate);
  };

  const handleCompleteLesson = () => {
    const earned = completeLesson(mod.id);
    const msg =
      earned && earned.length > 0
        ? `Lesson completed! Earned badge: ${earned.join(', ')}`
        : `Lesson "${mod.title}" marked as completed!`;
    announce(msg, true);
  };

  const tabs = [
    {
      id: 'read',
      label: 'Read',
      content: (
        <div className="stack">
          <Card>
            <h2>Lesson Reading</h2>
            {mod.fullText.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </Card>
          <Card tint>
            <h3>Explain Simply</h3>
            <p style={{ marginBottom: 0 }}>{mod.simpleSummary}</p>
          </Card>
          <VisualInstructionCard visualCard={mod.visualCard} />
        </div>
      ),
    },
    {
      id: 'steps',
      label: 'Step by step',
      content: (
        <Card className="stack">
          <div className="flex-between">
            <h2 style={{ margin: 0 }}>
              Step {stepIdx + 1} of {mod.steps.length}
            </h2>
            <span className={`badge ${completedSteps.includes(stepIdx) ? 'badge-success' : ''}`}>
              {completedSteps.includes(stepIdx) ? '✓ Done' : 'Not done yet'}
            </span>
          </div>

          <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>{mod.steps[stepIdx]}</p>

          <div className="flex-row">
            <Button
              variant="secondary"
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
              disabled={stepIdx === 0}
            >
              Previous step
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                toggleStepDone(mod.id, stepIdx);
                announce(`Step ${stepIdx + 1} toggled`, true);
              }}
            >
              {completedSteps.includes(stepIdx) ? 'Unmark step done' : 'Mark step done'}
            </Button>
            <Button
              variant="secondary"
              onClick={() => setStepIdx((i) => Math.min(mod.steps.length - 1, i + 1))}
              disabled={stepIdx >= mod.steps.length - 1}
            >
              Next step
            </Button>
          </div>

          <Card tint>
            <h3>Explain Simply</h3>
            <p style={{ marginBottom: 0 }}>{mod.simpleSummary}</p>
          </Card>
        </Card>
      ),
    },
    {
      id: 'captions',
      label: 'Captions & transcript',
      content: (
        <div className="stack">
          <VideoSimulator slides={mod.transcript} title={mod.title} />
          <VisualInstructionCard visualCard={mod.visualCard} />
        </div>
      ),
    },
    {
      id: 'audio',
      label: 'Audio description',
      content: (
        <Card className="stack">
          <h2>Audio Description of Visuals</h2>
          <p>{mod.audioDescription}</p>
          {supported && (
            <div className="flex-row">
              <Button
                variant="primary"
                onClick={() => speak(mod.audioDescription, preferences.ttsRate)}
              >
                Read audio description aloud
              </Button>
              <Button variant="secondary" onClick={stop} disabled={!speaking}>
                Stop
              </Button>
            </div>
          )}
          <VisualInstructionCard visualCard={mod.visualCard} />
        </Card>
      ),
    },
  ];

  return (
    <div className="stack" style={{ gap: '1.75rem' }}>
      <div className="page-header flex-between">
        <div>
          <span className="badge">
            Module {mod.number} of {MODULES.length} • {mod.minutes} min
          </span>
          <h1 tabIndex={-1} style={{ marginTop: '0.5rem' }}>
            {mod.title}
          </h1>
          <p className="lead">{mod.goal}</p>
        </div>

        <div className="flex-row">
          {supported ? (
            <>
              <Button variant="primary" onClick={handleListen}>
                Listen
              </Button>
              <Button variant="secondary" onClick={stop} disabled={!speaking}>
                Stop
              </Button>
            </>
          ) : (
            <span className="badge badge-warning">TTS unsupported in this browser</span>
          )}
        </div>
      </div>

      <Tabs tabs={tabs} activeId={mode} onChange={setMode} label="Lesson learning modes" />

      {/* Practice Task */}
      <Card tint>
        <h2>Practice Task</h2>
        <p>{mod.practiceTask.prompt}</p>
        <Link to="/editor" className="btn btn-warm">
          {mod.practiceTask.ctaLabel}
        </Link>
      </Card>

      {/* Quiz */}
      <Quiz
        moduleId={mod.id}
        questions={mod.quiz}
        onCompleteQuiz={(score, total) => {
          saveQuizScore(mod.id, score, total);
          announce(`Quiz submitted: ${score} out of ${total}`, true);
        }}
      />

      {/* Complete & Module Navigation */}
      <Card className="flex-between">
        <div className="flex-row">
          <Button variant="primary" onClick={handleCompleteLesson}>
            {isCompleted ? '✓ Lesson Completed' : 'Complete lesson'}
          </Button>
        </div>
        <div className="flex-row">
          {prevMod && (
            <Link to={`/course/${prevMod.id}`} className="btn btn-secondary">
              ← Previous: {prevMod.title}
            </Link>
          )}
          {nextMod && (
            <Link to={`/course/${nextMod.id}`} className="btn btn-secondary">
              Next: {nextMod.title} →
            </Link>
          )}
        </div>
      </Card>
    </div>
  );
}
