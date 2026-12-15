import React, { createContext, useContext, useState, useCallback, useRef } from 'react';

const AnnouncerContext = createContext(null);

export function AnnouncerProvider({ children }) {
  const [liveMessage, setLiveMessage] = useState('');
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);

  const announce = useCallback((message, showToast = false) => {
    if (!message) return;
    // Clear and re-set in next tick so identical consecutive announcements are spoken
    setLiveMessage('');
    window.setTimeout(() => {
      setLiveMessage(message);
    }, 20);

    if (showToast) {
      setToast(message);
      clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(() => {
        setToast('');
      }, 4000);
    }
  }, []);

  const clearToast = useCallback(() => {
    setToast('');
    clearTimeout(toastTimerRef.current);
  }, []);

  return (
    <AnnouncerContext.Provider value={{ announce, toast, clearToast }}>
      {children}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </div>
      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          <div className="flex-between">
            <span>{toast}</span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={clearToast}
              aria-label="Dismiss notification"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </AnnouncerContext.Provider>
  );
}

export function useAnnouncer() {
  const ctx = useContext(AnnouncerContext);
  if (!ctx) {
    return { announce: () => {}, toast: '', clearToast: () => {} };
  }
  return ctx;
}
