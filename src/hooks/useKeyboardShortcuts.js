import { useEffect, useRef } from 'react';

function isTypingElement(target) {
  if (!target) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (target.isContentEditable) return true;
  return false;
}

export function useKeyboardShortcuts({
  enabled = true,
  onNavigate,
  onHelp,
  onIncreaseText,
  onDecreaseText,
  onReadPage,
  onEscape,
}) {
  const gPressedRef = useRef(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onEscape?.();
        return;
      }

      if (isTypingElement(e.target) || e.ctrlKey || e.metaKey || e.altKey) {
        return;
      }

      const key = e.key.toLowerCase();

      if (gPressedRef.current) {
        gPressedRef.current = false;
        clearTimeout(timerRef.current);
        if (key === 'd') {
          e.preventDefault();
          onNavigate?.('/dashboard');
        } else if (key === 'c') {
          e.preventDefault();
          onNavigate?.('/course');
        } else if (key === 'e') {
          e.preventDefault();
          onNavigate?.('/editor');
        } else if (key === 'p') {
          e.preventDefault();
          onNavigate?.('/portfolio');
        }
        return;
      }

      if (key === 'g') {
        gPressedRef.current = true;
        timerRef.current = setTimeout(() => {
          gPressedRef.current = false;
        }, 900);
        return;
      }

      if (e.key === '?' || (e.shiftKey && key === '/')) {
        e.preventDefault();
        onHelp?.();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        onIncreaseText?.();
      } else if (e.key === '-') {
        e.preventDefault();
        onDecreaseText?.();
      } else if (key === 'r') {
        e.preventDefault();
        onReadPage?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timerRef.current);
    };
  }, [enabled, onNavigate, onHelp, onIncreaseText, onDecreaseText, onReadPage, onEscape]);
}
