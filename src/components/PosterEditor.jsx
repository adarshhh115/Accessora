import React, { useState, useEffect, useCallback } from 'react';
import { POSTER_TEMPLATES } from '../data/posterTemplates';
import { useUndoRedo } from '../hooks/useUndoRedo';
import { usePreferences } from '../context/PreferencesContext';
import { useProgress } from '../context/ProgressContext';
import { useAnnouncer } from '../context/AnnouncerContext';
import { useSpeech } from '../hooks/useSpeech';
import { exportPosterPNG, describePoster } from '../utils/posterExport';
import { ElementsPanel } from './ElementsPanel';
import { PosterCanvas } from './PosterCanvas';
import { PropertiesPanel } from './PropertiesPanel';
import { Button } from './Button';
import { Modal } from './Modal';

export function PosterEditor({ initialPoster = null }) {
  const { preferences } = usePreferences();
  const { progress, savePosterToPortfolio, saveEditorDraft } = useProgress();
  const { announce } = useAnnouncer();
  const { supported, speak } = useSpeech();

  const startState = initialPoster
    ? { elements: initialPoster.elements || [], background: initialPoster.background || '#FFFFFF' }
    : progress.editorDraft || {
        elements: POSTER_TEMPLATES.event.elements,
        background: POSTER_TEMPLATES.event.background,
      };

  const { state, set, undo, redo, reset, canUndo, canRedo } = useUndoRedo(startState);
  const [selectedId, setSelectedId] = useState(startState.elements[0]?.id || null);
  const [simpleMode, setSimpleMode] = useState(Boolean(preferences.simpleMode));
  const [commandText, setCommandText] = useState('');
  const [descriptionCaption, setDescriptionCaption] = useState('');
  const [saveOpen, setSaveOpen] = useState(false);
  const [clearOpen, setClearOpen] = useState(false);
  const [posterTitle, setPosterTitle] = useState(initialPoster?.title || 'My Accessible Poster');

  const selectedElement = state.elements.find((e) => e.id === selectedId) || null;

  // Auto-save draft
  useEffect(() => {
    saveEditorDraft(state);
  }, [state, saveEditorDraft]);

  // Undo / Redo keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          redo();
          announce('Redid change');
        } else {
          undo();
          announce('Undid change');
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [undo, redo, announce]);

  const addElement = useCallback(
    (type, iconName = 'star') => {
      const id = `el-${Date.now()}`;
      let nextEl;
      if (type === 'text') {
        nextEl = {
          id,
          type: 'text',
          text: 'New Headline',
          x: 60,
          y: 60,
          width: 340,
          height: 80,
          fontSize: 32,
          fontFamily: 'Inter, system-ui, sans-serif',
          bold: true,
          italic: false,
          align: 'left',
          color: state.background === '#0B1F44' ? '#FFFFFF' : '#0B1F44',
          fill: 'transparent',
          borderWidth: 0,
          borderColor: '#0B1F44',
          opacity: 1,
          rotation: 0,
        };
        announce('Text box added at top left');
      } else if (type === 'rect' || type === 'circle') {
        nextEl = {
          id,
          type,
          x: 100,
          y: 120,
          width: 180,
          height: type === 'circle' ? 180 : 120,
          fill: '#1E4FA3',
          borderWidth: 0,
          borderColor: '#0B1F44',
          opacity: 1,
          rotation: 0,
        };
        announce(`${type === 'circle' ? 'Circle' : 'Rectangle'} added`);
      } else {
        nextEl = {
          id,
          type: 'icon',
          iconName,
          x: 240,
          y: 240,
          width: 90,
          height: 90,
          fill: '#F5B700',
          borderWidth: 0,
          borderColor: '#0B1F44',
          opacity: 1,
          rotation: 0,
        };
        announce(`${iconName} icon added`);
      }
      set((prev) => ({ ...prev, elements: [...prev.elements, nextEl] }));
      setSelectedId(id);
    },
    [set, state.background, announce]
  );

  const updateElement = useCallback(
    (id, patch) => {
      set((prev) => ({
        ...prev,
        elements: prev.elements.map((el) => (el.id === id ? { ...el, ...patch } : el)),
      }));
    },
    [set]
  );

  const deleteElement = useCallback(
    (id) => {
      set((prev) => ({
        ...prev,
        elements: prev.elements.filter((el) => el.id !== id),
      }));
      if (selectedId === id) setSelectedId(null);
      announce('Element deleted');
    },
    [set, selectedId, announce]
  );

  const duplicateElement = useCallback(
    (id) => {
      const target = state.elements.find((el) => el.id === id);
      if (!target) return;
      const copy = {
        ...target,
        id: `el-${Date.now()}`,
        x: Math.min(560, target.x + 20),
        y: Math.min(760, target.y + 20),
      };
      set((prev) => ({ ...prev, elements: [...prev.elements, copy] }));
      setSelectedId(copy.id);
      announce('Element duplicated');
    },
    [state.elements, set, announce]
  );

  const moveLayer = useCallback(
    (id, direction) => {
      set((prev) => {
        const idx = prev.elements.findIndex((el) => el.id === id);
        if (idx < 0) return prev;
        const targetIdx = idx + direction;
        if (targetIdx < 0 || targetIdx >= prev.elements.length) return prev;
        const copy = [...prev.elements];
        const [item] = copy.splice(idx, 1);
        copy.splice(targetIdx, 0, item);
        return { ...prev, elements: copy };
      });
      announce('Layer order updated');
    },
    [set, announce]
  );

  const loadTemplate = (key) => {
    const tpl = POSTER_TEMPLATES[key];
    if (!tpl) return;
    reset({ elements: tpl.elements, background: tpl.background });
    setSelectedId(tpl.elements[0]?.id || null);
    announce(`Loaded ${tpl.name} template`, true);
  };

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    const cmd = commandText.trim().toLowerCase();
    if (!cmd) return;
    if (cmd.includes('add text')) addElement('text');
    else if (cmd.includes('add circle')) addElement('circle');
    else if (cmd.includes('add rect') || cmd.includes('add box')) addElement('rect');
    else if (cmd.includes('add star')) addElement('icon', 'star');
    else if (cmd.includes('bigger') && selectedElement?.type === 'text') {
      updateElement(selectedElement.id, { fontSize: Math.min(96, (selectedElement.fontSize || 28) + 8) });
      announce('Text made bigger');
    } else if (cmd.includes('smaller') && selectedElement?.type === 'text') {
      updateElement(selectedElement.id, { fontSize: Math.max(12, (selectedElement.fontSize || 28) - 8) });
      announce('Text made smaller');
    } else if (cmd.includes('center') && selectedElement) {
      updateElement(selectedElement.id, { x: Math.round((600 - selectedElement.width) / 2) });
      announce('Element centered horizontally');
    } else if (cmd.includes('delete') && selectedElement) {
      deleteElement(selectedElement.id);
    } else {
      announce('Try commands like: add text, add circle, bigger, center, delete', true);
    }
    setCommandText('');
  };

  const handleDescribePoster = () => {
    const desc = describePoster(state.elements, state.background);
    setDescriptionCaption(desc);
    announce(desc);
    if (supported && preferences.ttsEnabled) {
      speak(desc, preferences.ttsRate);
    }
  };

  const handleSavePortfolio = (e) => {
    e.preventDefault();
    savePosterToPortfolio({
      id: initialPoster?.id,
      title: posterTitle.trim() || 'Untitled Poster',
      elements: state.elements,
      background: state.background,
    });
    setSaveOpen(false);
    announce(`Saved "${posterTitle}" to Portfolio`, true);
  };

  return (
    <div className="stack">
      {/* Top Toolbar */}
      <div className="editor-panel flex-between">
        <div className="flex-row">
          <Button variant="secondary" size="sm" onClick={undo} disabled={!canUndo}>
            Undo
          </Button>
          <Button variant="secondary" size="sm" onClick={redo} disabled={!canRedo}>
            Redo
          </Button>
          <label className="flex-row" style={{ gap: '0.4rem', fontWeight: 600 }}>
            <span>Background:</span>
            <input
              type="color"
              aria-label="Poster background color"
              value={state.background}
              onChange={(e) => set((prev) => ({ ...prev, background: e.target.value }))}
            />
          </label>
          <label className="flex-row" style={{ gap: '0.4rem', fontWeight: 600 }}>
            <input
              type="checkbox"
              checked={simpleMode}
              onChange={(e) => setSimpleMode(e.target.checked)}
            />
            <span>Simple Mode</span>
          </label>
        </div>

        <div className="flex-row">
          <Button variant="secondary" size="sm" onClick={handleDescribePoster}>
            Describe my poster
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              exportPosterPNG(state.elements, state.background);
              announce('Exported poster as PNG', true);
            }}
          >
            Export PNG
          </Button>
          <Button variant="primary" size="sm" onClick={() => setSaveOpen(true)}>
            Save to Portfolio
          </Button>
          <Button variant="danger" size="sm" onClick={() => setClearOpen(true)}>
            Clear
          </Button>
        </div>
      </div>

      {/* Starter Templates & Command Bar */}
      <div className="editor-panel flex-between">
        <div className="flex-row">
          <strong>Templates:</strong>
          {Object.entries(POSTER_TEMPLATES).map(([key, tpl]) => (
            <Button key={key} variant="secondary" size="sm" onClick={() => loadTemplate(key)}>
              {tpl.name}
            </Button>
          ))}
        </div>

        <form onSubmit={handleCommandSubmit} className="flex-row" style={{ flex: '1 1 260px', justifyContent: 'flex-end' }}>
          <label htmlFor="editor-command-bar" className="sr-only">
            Command bar
          </label>
          <input
            id="editor-command-bar"
            type="text"
            className="input"
            style={{ maxWidth: '240px' }}
            placeholder='Command: "add text", "center"...'
            value={commandText}
            onChange={(e) => setCommandText(e.target.value)}
          />
          <Button type="submit" variant="secondary" size="sm">
            Run
          </Button>
        </form>
      </div>

      {simpleMode && (
        <div className="card card-tint" role="note" style={{ padding: '0.85rem 1rem' }}>
          <strong>Simple Mode Hint:</strong> 1. Add Text or a Shape. 2. Change text or color on the right. 3. Use Move buttons or arrow keys. 4. Click Save to Portfolio.
        </div>
      )}

      {descriptionCaption && (
        <div className="caption-bar" role="status">
          {descriptionCaption}
        </div>
      )}

      {/* Main 3-Column Editor */}
      <div className="editor-layout">
        <ElementsPanel
          elements={state.elements}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onAddElement={addElement}
          onMoveLayer={moveLayer}
          onDuplicate={duplicateElement}
          onDelete={deleteElement}
        />

        <PosterCanvas
          elements={state.elements}
          background={state.background}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onUpdateElement={updateElement}
          onDeleteElement={deleteElement}
          onDuplicateElement={duplicateElement}
          onAnnounceMove={announce}
        />

        <PropertiesPanel
          selected={selectedElement}
          elements={state.elements}
          background={state.background}
          simpleMode={simpleMode}
          onUpdate={updateElement}
          onAnnounce={announce}
        />
      </div>

      {/* Save Modal */}
      <Modal isOpen={saveOpen} onClose={() => setSaveOpen(false)} title="Save Poster to Portfolio" id="save-poster-modal">
        <form onSubmit={handleSavePortfolio} className="stack">
          <div className="field">
            <label htmlFor="poster-title-input">Poster Title</label>
            <input
              id="poster-title-input"
              type="text"
              className="input"
              required
              value={posterTitle}
              onChange={(e) => setPosterTitle(e.target.value)}
            />
          </div>
          <div className="flex-row">
            <Button type="submit" variant="primary">
              Save Poster
            </Button>
            <Button variant="secondary" onClick={() => setSaveOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      {/* Clear Confirm Modal */}
      <Modal isOpen={clearOpen} onClose={() => setClearOpen(false)} title="Clear Canvas?" id="clear-canvas-modal">
        <p>This will remove all elements from the current canvas.</p>
        <div className="flex-row">
          <Button
            variant="danger"
            onClick={() => {
              reset({ elements: [], background: '#FFFFFF' });
              setSelectedId(null);
              setClearOpen(false);
              announce('Canvas cleared', true);
            }}
          >
            Yes, clear canvas
          </Button>
          <Button variant="secondary" onClick={() => setClearOpen(false)}>
            Cancel
          </Button>
        </div>
      </Modal>
    </div>
  );
}
