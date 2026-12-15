import React from 'react';
import { Modal } from './Modal';

const SHORTCUTS = [
  { keys: '?', desc: 'Open this Keyboard Shortcuts help dialog' },
  { keys: 'g then d', desc: 'Go to Dashboard' },
  { keys: 'g then c', desc: 'Go to Course Overview' },
  { keys: 'g then e', desc: 'Go to Poster Editor' },
  { keys: 'g then p', desc: 'Go to Portfolio' },
  { keys: '+ / -', desc: 'Increase or decrease text size' },
  { keys: 'r', desc: 'Read the current page aloud' },
  { keys: 'Esc', desc: 'Stop reading aloud or close open dialogs' },
  { keys: 'Arrows / Shift+Arrows', desc: 'In Poster Editor: move selected element 5px or 20px' },
  { keys: 'Ctrl/Cmd + Z / Shift+Z', desc: 'In Poster Editor: Undo / Redo' },
];

export function HelpModal({ isOpen, onClose }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Keyboard Shortcuts" id="help-shortcuts-modal">
      <p className="muted" style={{ marginTop: 0 }}>
        Shortcuts are automatically paused while you are typing inside text inputs.
      </p>
      <ul className="stack" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {SHORTCUTS.map((s) => (
          <li
            key={s.keys}
            className="flex-between"
            style={{
              padding: '0.5rem 0.75rem',
              borderRadius: '8px',
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border)',
            }}
          >
            <kbd
              style={{
                fontWeight: 700,
                padding: '0.2rem 0.5rem',
                borderRadius: '6px',
                background: 'var(--color-tint)',
                border: '1px solid var(--color-border-strong)',
              }}
            >
              {s.keys}
            </kbd>
            <span>{s.desc}</span>
          </li>
        ))}
      </ul>
    </Modal>
  );
}
