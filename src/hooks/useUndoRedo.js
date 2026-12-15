import { useState, useCallback } from 'react';

export function useUndoRedo(initialPresent) {
  const [history, setHistory] = useState({
    past: [],
    present: initialPresent,
    future: [],
  });

  const set = useCallback((nextOrUpdater) => {
    setHistory((curr) => {
      const next = typeof nextOrUpdater === 'function' ? nextOrUpdater(curr.present) : nextOrUpdater;
      if (JSON.stringify(next) === JSON.stringify(curr.present)) return curr;
      return {
        past: [...curr.past.slice(-29), curr.present],
        present: next,
        future: [],
      };
    });
  }, []);

  const undo = useCallback(() => {
    setHistory((curr) => {
      if (curr.past.length === 0) return curr;
      const previous = curr.past[curr.past.length - 1];
      return {
        past: curr.past.slice(0, -1),
        present: previous,
        future: [curr.present, ...curr.future],
      };
    });
  }, []);

  const redo = useCallback(() => {
    setHistory((curr) => {
      if (curr.future.length === 0) return curr;
      const next = curr.future[0];
      return {
        past: [...curr.past, curr.present],
        present: next,
        future: curr.future.slice(1),
      };
    });
  }, []);

  const reset = useCallback((nextPresent) => {
    setHistory({ past: [], present: nextPresent, future: [] });
  }, []);

  return {
    state: history.present,
    set,
    undo,
    redo,
    reset,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
  };
}
