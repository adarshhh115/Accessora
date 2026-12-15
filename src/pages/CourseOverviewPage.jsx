import React from 'react';
import { Link } from 'react-router-dom';
import { COURSE_TITLE, MODULES } from '../data/course';
import { useProgress } from '../context/ProgressContext';
import { Card } from '../components/Card';
import { ProgressBar } from '../components/ProgressBar';

export function CourseOverviewPage() {
  const { progress } = useProgress();
  const completedCount = progress.completedLessons.length;

  return (
    <div className="stack" style={{ gap: '1.75rem' }}>
      <div className="page-header">
        <h1 tabIndex={-1}>{COURSE_TITLE}</h1>
        <p className="lead">
          6 beginner-friendly modules covering purpose, layout, typography, color contrast, shapes, and a final poster project.
        </p>
      </div>

      <Card>
        <ProgressBar
          value={completedCount}
          max={MODULES.length}
          label={`${completedCount} of ${MODULES.length} modules completed`}
        />
      </Card>

      <div className="grid-2">
        {MODULES.map((mod) => {
          const done = progress.completedLessons.includes(mod.id);
          const stepsDone = (progress.completedSteps[mod.id] || []).length;
          return (
            <Card key={mod.id}>
              <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                <span className="badge">Module {mod.number} • {mod.minutes} min</span>
                <span className={`badge ${done ? 'badge-success' : ''}`}>
                  <span aria-hidden="true">{done ? '✓' : '○'}</span>
                  <span>{done ? 'Completed' : `${stepsDone}/${mod.steps.length} steps`}</span>
                </span>
              </div>
              <h2>{mod.title}</h2>
              <p className="muted">{mod.goal}</p>
              <Link to={`/course/${mod.id}`} className="btn btn-primary">
                {done ? 'Review module' : 'Start module'}
              </Link>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
