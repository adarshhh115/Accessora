import React from 'react';
import { Modal } from './Modal';
import { AccessibilityControls } from './AccessibilityControls';

export function AccessibilityToolbar({ isOpen, onOpen, onClose, onReadPage }) {
  return (
    <>
      <button
        type="button"
        className="a11y-fab"
        onClick={onOpen}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label="Open Accessibility Toolbar"
      >
        <span aria-hidden="true">A11y</span>
        <span>Accessibility</span>
      </button>

      <Modal
        isOpen={isOpen}
        onClose={onClose}
        title="Accessibility Toolbar"
        id="accessibility-toolbar-dialog"
      >
        <AccessibilityControls showReset onReadPage={onReadPage} />
      </Modal>
    </>
  );
}
