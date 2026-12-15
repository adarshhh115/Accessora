import { useState, useCallback, useEffect } from 'react';

export function useSpeech() {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const [speaking, setSpeaking] = useState(false);

  const stop = useCallback(() => {
    if (!supported) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speech synthesis errors
    }
    setSpeaking(false);
  }, [supported]);

  const speak = useCallback(
    (text, rate = 1) => {
      if (!supported || !text) return false;
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = Math.min(2, Math.max(0.5, Number(rate) || 1));
        utterance.onend = () => setSpeaking(false);
        utterance.onerror = () => setSpeaking(false);
        setSpeaking(true);
        window.speechSynthesis.speak(utterance);
        return true;
      } catch {
        setSpeaking(false);
        return false;
      }
    },
    [supported]
  );

  useEffect(() => {
    return () => {
      if (supported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, [supported]);

  return { supported, speaking, speak, stop };
}
