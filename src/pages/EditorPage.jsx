import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import { PosterEditor } from '../components/PosterEditor';

export function EditorPage() {
  const [searchParams] = useSearchParams();
  const posterId = searchParams.get('poster');
  const { progress } = useProgress();

  const initialPoster = posterId
    ? progress.portfolio.find((p) => p.id === posterId) || null
    : null;

  return (
    <div className="stack">
      <div className="page-header" style={{ marginBottom: '0.5rem' }}>
        <h1 tabIndex={-1}>Poster Editor</h1>
        <p className="lead">
          Design accessible posters using keyboard, mouse, or the command bar. Drafts auto-save automatically.
        </p>
      </div>
      <PosterEditor key={posterId || 'draft'} initialPoster={initialPoster} />
    </div>
  );
}
