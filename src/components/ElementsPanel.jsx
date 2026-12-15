import React from 'react';
import { Button } from './Button';

export function ElementsPanel({
  elements,
  selectedId,
  onSelect,
  onAddElement,
  onMoveLayer,
  onDuplicate,
  onDelete,
}) {
  const describeLayer = (el, idx) => {
    if (el.type === 'text') return `${idx + 1}. Text: ${(el.text || 'Empty').slice(0, 18)}`;
    if (el.type === 'icon') return `${idx + 1}. Icon: ${el.iconName}`;
    return `${idx + 1}. ${el.type === 'circle' ? 'Circle' : 'Rectangle'}`;
  };

  return (
    <aside className="editor-panel stack" aria-label="Add elements and layers">
      <div>
        <h2 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>Add Elements</h2>
        <div className="flex-row">
          <Button variant="primary" size="sm" onClick={() => onAddElement('text')}>
            + Text
          </Button>
          <Button variant="secondary" size="sm" onClick={() => onAddElement('rect')}>
            + Rectangle
          </Button>
          <Button variant="secondary" size="sm" onClick={() => onAddElement('circle')}>
            + Circle
          </Button>
          <Button variant="secondary" size="sm" onClick={() => onAddElement('icon', 'star')}>
            + Star
          </Button>
          <Button variant="secondary" size="sm" onClick={() => onAddElement('icon', 'heart')}>
            + Heart
          </Button>
          <Button variant="secondary" size="sm" onClick={() => onAddElement('icon', 'arrow')}>
            + Arrow
          </Button>
        </div>
      </div>

      <div>
        <h2 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>
          Layers ({elements.length})
        </h2>
        {elements.length === 0 ? (
          <p className="muted" style={{ margin: 0, fontSize: '0.92rem' }}>
            No elements yet. Add text or a shape above, or load a template.
          </p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {elements.map((el, idx) => {
              const isSelected = el.id === selectedId;
              return (
                <li key={el.id} className={`layer-item ${isSelected ? 'is-selected' : ''}`}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1, justifyContent: 'flex-start', textAlign: 'left' }}
                    aria-pressed={isSelected}
                    onClick={() => onSelect(el.id)}
                  >
                    {describeLayer(el, idx)}
                  </button>
                  <div className="flex-row" style={{ gap: '0.25rem' }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      aria-label={`Move ${describeLayer(el, idx)} down in layer order`}
                      disabled={idx === 0}
                      onClick={() => onMoveLayer(el.id, -1)}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      aria-label={`Move ${describeLayer(el, idx)} up in layer order`}
                      disabled={idx === elements.length - 1}
                      onClick={() => onMoveLayer(el.id, 1)}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      aria-label={`Duplicate ${describeLayer(el, idx)}`}
                      onClick={() => onDuplicate(el.id)}
                    >
                      Copy
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      aria-label={`Delete ${describeLayer(el, idx)}`}
                      onClick={() => onDelete(el.id)}
                    >
                      Del
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </aside>
  );
}
