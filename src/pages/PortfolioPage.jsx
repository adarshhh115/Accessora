import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProgress } from '../context/ProgressContext';
import { useAnnouncer } from '../context/AnnouncerContext';
import { exportPosterPNG } from '../utils/posterExport';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';

export function PortfolioPage() {
  const { progress, renamePortfolioItem, duplicatePortfolioItem, deletePortfolioItem } = useProgress();
  const { announce } = useAnnouncer();

  const [renamingItem, setRenamingItem] = useState(null);
  const [newTitle, setNewTitle] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const handleRenameSubmit = (e) => {
    e.preventDefault();
    if (!renamingItem || !newTitle.trim()) return;
    renamePortfolioItem(renamingItem.id, newTitle.trim());
    announce(`Renamed poster to ${newTitle.trim()}`, true);
    setRenamingItem(null);
  };

  return (
    <div className="stack" style={{ gap: '1.75rem' }}>
      <div className="page-header flex-between">
        <div>
          <h1 tabIndex={-1}>Your Portfolio</h1>
          <p className="lead">
            Open, rename, duplicate, or export any poster you created.
          </p>
        </div>
        <Link to="/editor" className="btn btn-primary">
          + Create New Poster
        </Link>
      </div>

      {progress.portfolio.length === 0 ? (
        <Card className="stack" style={{ alignItems: 'flex-start' }}>
          <h2>No saved posters yet</h2>
          <p className="muted">
            Design a poster in the Poster Editor and click “Save to Portfolio” to see it here.
          </p>
          <Link to="/editor" className="btn btn-primary">
            Open Poster Editor
          </Link>
        </Card>
      ) : (
        <div className="grid-3">
          {progress.portfolio.map((item) => (
            <Card key={item.id} className="stack">
              {item.thumbnail ? (
                <img
                  src={item.thumbnail}
                  alt={item.altText || item.title}
                  style={{
                    width: '100%',
                    borderRadius: '8px',
                    border: '1px solid var(--color-border)',
                  }}
                />
              ) : (
                <div
                  style={{
                    height: '180px',
                    borderRadius: '8px',
                    background: item.background || '#FFFFFF',
                    border: '1px solid var(--color-border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1rem',
                    textAlign: 'center',
                  }}
                >
                  <span>{item.altText || item.title}</span>
                </div>
              )}

              <div>
                <h2 style={{ fontSize: '1.15rem', marginBottom: '0.25rem' }}>{item.title}</h2>
                <p className="muted" style={{ fontSize: '0.85rem', margin: 0 }}>
                  Updated {new Date(item.updatedAt).toLocaleDateString()} • {item.elements?.length || 0} elements
                </p>
              </div>

              <div className="flex-row">
                <Link to={`/editor?poster=${item.id}`} className="btn btn-primary btn-sm">
                  Open / Edit
                </Link>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    exportPosterPNG(item.elements, item.background, `${item.title}.png`);
                    announce(`Exported ${item.title} as PNG`, true);
                  }}
                >
                  Export PNG
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setRenamingItem(item);
                    setNewTitle(item.title);
                  }}
                >
                  Rename
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    duplicatePortfolioItem(item.id);
                    announce(`Duplicated ${item.title}`, true);
                  }}
                >
                  Duplicate
                </Button>
                <Button variant="danger" size="sm" onClick={() => setDeletingId(item.id)}>
                  Delete
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Rename Modal */}
      <Modal
        isOpen={Boolean(renamingItem)}
        onClose={() => setRenamingItem(null)}
        title="Rename Poster"
        id="rename-poster-modal"
      >
        <form onSubmit={handleRenameSubmit} className="stack">
          <div className="field">
            <label htmlFor="rename-poster-input">New Title</label>
            <input
              id="rename-poster-input"
              type="text"
              className="input"
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
          </div>
          <div className="flex-row">
            <Button type="submit" variant="primary">
              Save Name
            </Button>
            <Button variant="secondary" onClick={() => setRenamingItem(null)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal
        isOpen={Boolean(deletingId)}
        onClose={() => setDeletingId(null)}
        title="Delete Poster?"
        id="delete-poster-modal"
      >
        <p>Are you sure you want to remove this poster from your portfolio?</p>
        <div className="flex-row">
          <Button
            variant="danger"
            onClick={() => {
              deletePortfolioItem(deletingId);
              setDeletingId(null);
              announce('Poster deleted from portfolio', true);
            }}
          >
            Yes, delete
          </Button>
          <Button variant="secondary" onClick={() => setDeletingId(null)}>
            Cancel
          </Button>
        </div>
      </Modal>
    </div>
  );
}
