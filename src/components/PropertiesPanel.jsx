import React from 'react';
import { SAFE_FONTS, ACCESSIBLE_SWATCHES } from '../data/posterTemplates';
import { getContrastRatio, meetsWCAGAA, pickAccessibleTextColor } from '../utils/contrast';
import { Button } from './Button';

function findUnderlyingBackground(selected, elements, canvasBg) {
  if (!selected) return canvasBg;
  if (selected.fill && selected.fill !== 'transparent') return selected.fill;
  const idx = elements.findIndex((e) => e.id === selected.id);
  for (let i = idx - 1; i >= 0; i--) {
    const el = elements[i];
    if (
      (el.type === 'rect' || el.type === 'circle') &&
      selected.x >= el.x &&
      selected.y >= el.y &&
      selected.x <= el.x + el.width &&
      selected.y <= el.y + el.height
    ) {
      return el.fill || canvasBg;
    }
  }
  return canvasBg;
}

export function PropertiesPanel({
  selected,
  elements,
  background,
  simpleMode,
  onUpdate,
  onAnnounce,
}) {
  if (!selected) {
    return (
      <aside className="editor-panel" aria-label="Element properties">
        <h2 style={{ fontSize: '1.1rem' }}>Properties</h2>
        <p className="muted">
          Select any element on the canvas or in the Layers list to edit its text, color, size, or position.
        </p>
      </aside>
    );
  }

  const underlyingBg = findUnderlyingBackground(selected, elements, background);
  const contrastRatio =
    selected.type === 'text' ? getContrastRatio(selected.color || '#0B1F44', underlyingBg) : null;
  const isLarge = selected.type === 'text' && (selected.fontSize >= 24 || (selected.bold && selected.fontSize >= 19));
  const passesContrast = contrastRatio !== null ? meetsWCAGAA(contrastRatio, isLarge) : true;

  const nudge = (dx, dy, label) => {
    onUpdate(selected.id, {
      x: Math.max(0, Math.min(580, selected.x + dx)),
      y: Math.max(0, Math.min(780, selected.y + dy)),
    });
    onAnnounce?.(label);
  };

  return (
    <aside className="editor-panel stack" aria-label="Element properties">
      <h2 style={{ fontSize: '1.1rem', margin: 0 }}>Properties</h2>

      {/* Text properties */}
      {selected.type === 'text' && (
        <>
          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="prop-text">Text Content</label>
            <textarea
              id="prop-text"
              className="textarea"
              rows={3}
              value={selected.text || ''}
              onChange={(e) => onUpdate(selected.id, { text: e.target.value })}
            />
          </div>

          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="prop-font-size">Font Size ({selected.fontSize}px)</label>
            <input
              id="prop-font-size"
              type="range"
              min="12"
              max="96"
              value={selected.fontSize || 28}
              onChange={(e) => onUpdate(selected.id, { fontSize: Number(e.target.value) })}
            />
          </div>

          {!simpleMode && (
            <>
              <div className="field" style={{ marginBottom: 0 }}>
                <label htmlFor="prop-font-family">Font Family</label>
                <select
                  id="prop-font-family"
                  className="select"
                  value={selected.fontFamily || SAFE_FONTS[0].value}
                  onChange={(e) => onUpdate(selected.id, { fontFamily: e.target.value })}
                >
                  {SAFE_FONTS.map((f) => (
                    <option key={f.value} value={f.value}>
                      {f.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex-row">
                <Button
                  variant={selected.bold ? 'primary' : 'secondary'}
                  size="sm"
                  aria-pressed={Boolean(selected.bold)}
                  onClick={() => onUpdate(selected.id, { bold: !selected.bold })}
                >
                  Bold
                </Button>
                <Button
                  variant={selected.italic ? 'primary' : 'secondary'}
                  size="sm"
                  aria-pressed={Boolean(selected.italic)}
                  onClick={() => onUpdate(selected.id, { italic: !selected.italic })}
                >
                  Italic
                </Button>
                {['left', 'center', 'right'].map((al) => (
                  <Button
                    key={al}
                    variant={selected.align === al ? 'primary' : 'secondary'}
                    size="sm"
                    aria-pressed={selected.align === al}
                    onClick={() => onUpdate(selected.id, { align: al })}
                  >
                    {al}
                  </Button>
                ))}
              </div>
            </>
          )}

          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="prop-text-color">Text Color</label>
            <input
              id="prop-text-color"
              type="color"
              value={selected.color || '#0B1F44'}
              onChange={(e) => onUpdate(selected.id, { color: e.target.value })}
              style={{ width: '100%', height: '44px' }}
            />
            <div className="swatch-grid" aria-label="Accessible text color swatches">
              {ACCESSIBLE_SWATCHES.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  className="swatch-btn"
                  style={{ backgroundColor: hex }}
                  aria-label={`Set text color to ${hex}`}
                  onClick={() => onUpdate(selected.id, { color: hex })}
                />
              ))}
            </div>
          </div>

          {/* Live Contrast Checker */}
          <div
            className={`card ${passesContrast ? '' : 'card-tint'}`}
            style={{ padding: '0.75rem' }}
            role="status"
          >
            <div className="flex-between">
              <strong>Contrast Check</strong>
              <span className={`badge ${passesContrast ? 'badge-success' : 'badge-danger'}`}>
                <span aria-hidden="true">{passesContrast ? '✓' : '✕'}</span>
                <span>
                  {contrastRatio}:1 {passesContrast ? 'Pass' : 'Fail'}
                </span>
              </span>
            </div>
            {!passesContrast && (
              <Button
                variant="warm"
                size="sm"
                style={{ marginTop: '0.5rem', width: '100%' }}
                onClick={() => {
                  const best = pickAccessibleTextColor(underlyingBg);
                  onUpdate(selected.id, { color: best });
                  onAnnounce?.(`Contrast fixed automatically using ${best}`);
                }}
              >
                Fix contrast automatically
              </Button>
            )}
          </div>
        </>
      )}

      {/* Fill color for shapes/icons */}
      {selected.type !== 'text' && (
        <div className="field" style={{ marginBottom: 0 }}>
          <label htmlFor="prop-fill-color">Fill Color</label>
          <input
            id="prop-fill-color"
            type="color"
            value={selected.fill || '#1E4FA3'}
            onChange={(e) => onUpdate(selected.id, { fill: e.target.value })}
            style={{ width: '100%', height: '44px' }}
          />
          <div className="swatch-grid">
            {ACCESSIBLE_SWATCHES.map((hex) => (
              <button
                key={hex}
                type="button"
                className="swatch-btn"
                style={{ backgroundColor: hex }}
                aria-label={`Set fill color to ${hex}`}
                onClick={() => onUpdate(selected.id, { fill: hex })}
              />
            ))}
          </div>
        </div>
      )}

      {/* On-screen Move Buttons (no drag required) */}
      <div>
        <span style={{ fontWeight: 600, display: 'block', marginBottom: '0.35rem' }}>
          Move Element (10px)
        </span>
        <div className="flex-row">
          <Button variant="secondary" size="sm" onClick={() => nudge(0, -10, 'Moved up 10 pixels')}>
            Up
          </Button>
          <Button variant="secondary" size="sm" onClick={() => nudge(0, 10, 'Moved down 10 pixels')}>
            Down
          </Button>
          <Button variant="secondary" size="sm" onClick={() => nudge(-10, 0, 'Moved left 10 pixels')}>
            Left
          </Button>
          <Button variant="secondary" size="sm" onClick={() => nudge(10, 0, 'Moved right 10 pixels')}>
            Right
          </Button>
        </div>
      </div>

      {/* Size & Position */}
      {!simpleMode && (
        <>
          <div className="grid-2" style={{ gap: '0.5rem' }}>
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="prop-x">X</label>
              <input
                id="prop-x"
                type="number"
                className="input"
                value={selected.x}
                onChange={(e) => onUpdate(selected.id, { x: Number(e.target.value) })}
              />
            </div>
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="prop-y">Y</label>
              <input
                id="prop-y"
                type="number"
                className="input"
                value={selected.y}
                onChange={(e) => onUpdate(selected.id, { y: Number(e.target.value) })}
              />
            </div>
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="prop-w">Width</label>
              <input
                id="prop-w"
                type="number"
                className="input"
                min="20"
                max="600"
                value={selected.width}
                onChange={(e) => onUpdate(selected.id, { width: Number(e.target.value) })}
              />
            </div>
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="prop-h">Height</label>
              <input
                id="prop-h"
                type="number"
                className="input"
                min="20"
                max="800"
                value={selected.height}
                onChange={(e) => onUpdate(selected.id, { height: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="grid-2" style={{ gap: '0.5rem' }}>
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="prop-border">Border (px)</label>
              <input
                id="prop-border"
                type="number"
                className="input"
                min="0"
                max="12"
                value={selected.borderWidth || 0}
                onChange={(e) => onUpdate(selected.id, { borderWidth: Number(e.target.value) })}
              />
            </div>
            <div className="field" style={{ marginBottom: 0 }}>
              <label htmlFor="prop-rotation">Rotate (deg)</label>
              <input
                id="prop-rotation"
                type="number"
                className="input"
                min="-180"
                max="180"
                value={selected.rotation || 0}
                onChange={(e) => onUpdate(selected.id, { rotation: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="field" style={{ marginBottom: 0 }}>
            <label htmlFor="prop-opacity">
              Opacity ({Math.round((selected.opacity ?? 1) * 100)}%)
            </label>
            <input
              id="prop-opacity"
              type="range"
              min="0.1"
              max="1"
              step="0.05"
              value={selected.opacity ?? 1}
              onChange={(e) => onUpdate(selected.id, { opacity: parseFloat(e.target.value) })}
            />
          </div>
        </>
      )}
    </aside>
  );
}
