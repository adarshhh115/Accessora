import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { MODULES } from '../data/course';
import { usePreferences } from '../context/PreferencesContext';
import { useProgress, BADGE_DEFS } from '../context/ProgressContext';
import { useAnnouncer } from '../context/AnnouncerContext';
import { Card } from '../components/Card';
import { ProgressBar } from '../components/ProgressBar';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';

export function DashboardPage() {
  const { preferences } = usePreferences();
  const {
    progress,
    streak,
    exportProgressJSON,
    importProgressJSON,
    resetAllData,
  } = useProgress();
  const { announce } = useAnnouncer();
  const [resetOpen, setResetOpen] = useState(false);
  const fileInputRef = useRef(null);

  const completedCount = progress.completedLessons.length;
  const nextModule =
    MODULES.find((m) => !progress.completedLessons.includes(m.id)) || MODULES[MODULES.length - 1];

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      importProgressJSON(text);
      announce('Progress imported successfully', true);
    } catch {
      announce('Could not import file. Please choose a valid JSON backup.', true);
    }
    e.target.value = '';
  };

  return (
    <div className="stack" style={{ gap: '1.75rem' }}>
      <div className="page-header flex-between">
        <div>
          <h1 tabIndex={-1}>
            Welcome back{preferences.name ? `, ${preferences.name}` : ''}
          </h1>
          <p className="lead">
            Track your graphic design lessons, badges, and saved posters.
          </p>
        </div>
        <div className="flex-row">
          <Link to="/course" className="btn btn-secondary">
            Course Overview
          </Link>
          <Link to="/editor" className="btn btn-primary">
            Open Poster Editor
          </Link>
        </div>
      </div>

      {/* Stats & Continue Learning */}
      <div className="grid-2">
        <Card>
          <h2>Overall Course Progress</h2>
          <ProgressBar
            value={completedCount}
            max={MODULES.length}
            label={`${completedCount} of ${MODULES.length} modules completed`}
          />
          <div className="flex-row" style={{ marginTop: '1rem' }}>
            <span className="badge">Streak: {streak} day{streak === 1 ? '' : 's'}</span>
            <span className="badge">Badges: {progress.badges.length} / {BADGE_DEFS.length}</span>
            <span className="badge">Posters: {progress.portfolio.length}</span>
          </div>
        </Card>

        <Card tint>
          <span className="badge">Continue Learning</span>
          <h2 style={{ marginTop: '0.6rem' }}>
            Module {nextModule.number}: {nextModule.title}
          </h2>
          <p className="muted">{nextModule.goal}</p>
          <Link to={`/course/${nextModule.id}`} className="btn btn-primary">
            {completedCount === MODULES.length ? 'Review Module' : 'Continue Lesson'}
          </Link>
        </Card>
      </div>

      {/* Lessons List */}
      <section aria-labelledby="dash-lessons-heading">
        <h2 id="dash-lessons-heading">All Lessons</h2>
        <div className="grid-3">
          {MODULES.map((m) => {
            const done = progress.completedLessons.includes(m.id);
            const quiz = progress.quizScores[m.id];
            return (
              <Card key={m.id}>
                <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                  <span className="badge">Module {m.number}</span>
                  <span className={`badge ${done ? 'badge-success' : ''}`}>
                    <span aria-hidden="true">{done ? '✓' : '○'}</span>
                    <span>{done ? 'Completed' : 'In Progress'}</span>
                  </span>
                </div>
                <h3 style={{ fontSize: '1.1rem' }}>{m.title}</h3>
                <p className="muted" style={{ fontSize: '0.92rem' }}>
                  {m.minutes} min {quiz ? `• Quiz: ${quiz.score}/${quiz.total}` : ''}
                </p>
                <Link to={`/course/${m.id}`} className="btn btn-secondary btn-sm">
                  {done ? 'Review' : 'Open lesson'}
                </Link>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Badges */}
      <section aria-labelledby="dash-badges-heading">
        <h2 id="dash-badges-heading">Badges</h2>
        <div className="grid-3">
          {BADGE_DEFS.map((b) => {
            const earned = progress.badges.includes(b.id);
            return (
              <Card key={b.id} tint={earned}>
                <div className="flex-between">
                  <strong>{b.title}</strong>
                  <span className={`badge ${earned ? 'badge-success' : ''}`}>
                    {earned ? '✓ Earned' : 'Locked'}
                  </span>
                </div>
                <p className="muted" style={{ marginBottom: 0, marginTop: '0.35rem', fontSize: '0.9rem' }}>
                  {b.description}
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Recent Portfolio */}
      <section aria-labelledby="dash-portfolio-heading">
        <div className="flex-between" style={{ marginBottom: '0.75rem' }}>
          <h2 id="dash-portfolio-heading" style={{ margin: 0 }}>Recent Portfolio Posters</h2>
          <Link to="/portfolio">View all posters</Link>
        </div>
        {progress.portfolio.length === 0 ? (
          <Card>
            <p style={{ margin: 0 }}>
              No saved posters yet. <Link to="/editor">Create your first poster in the editor</Link>.
            </p>
          </Card>
        ) : (
          <div className="grid-3">
            {progress.portfolio.slice(0, 3).map((item) => (
              <Card key={item.id}>
                {item.thumbnail && (
                  <img
                    src={item.thumbnail}
                    alt={item.altText || item.title}
                    style={{ width: '100%', borderRadius: '8px', marginBottom: '0.5rem', border: '1px solid var(--color-border)' }}
                  />
                )}
                <h3 style={{ fontSize: '1.05rem', marginBottom: '0.25rem' }}>{item.title}</h3>
                <Link to={`/editor?poster=${item.id}`} className="btn btn-secondary btn-sm">
                  Edit poster
                </Link>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Backup & Reset */}
      <Card>
        <h2>Data &amp; Backup</h2>
        <div className="flex-row">
          <Button
            variant="secondary"
            onClick={() => {
              exportProgressJSON();
              announce('Exported progress JSON', true);
            }}
          >
            Export my progress (JSON)
          </Button>
          <Button variant="secondary" onClick={() => fileInputRef.current?.click()}>
            Import progress
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="sr-only"
            aria-label="Import progress JSON file"
            onChange={handleImport}
          />
          <Button variant="danger" onClick={() => setResetOpen(true)}>
            Reset all data
          </Button>
        </div>
      </Card>

      <Modal isOpen={resetOpen} onClose={() => setResetOpen(false)} title="Reset All Progress?" id="reset-data-modal">
        <p>This will erase your completed lessons, badges, and saved posters.</p>
        <div className="flex-row">
          <Button
            variant="danger"
            onClick={() => {
              resetAllData();
              setResetOpen(false);
              announce('All progress data has been reset', true);
            }}
          >
            Yes, reset all data
          </Button>
          <Button variant="secondary" onClick={() => setResetOpen(false)}>
            Cancel
          </Button>
        </div>
      </Modal>
    </div>
  );
}
