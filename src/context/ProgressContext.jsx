import React, { createContext, useContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateThumbnail, describePoster } from '../utils/posterExport';

export const BADGE_DEFS = [
  { id: 'first-lesson', title: 'First Lesson', description: 'Completed your first design lesson.' },
  { id: 'typography-pro', title: 'Typography Pro', description: 'Completed the Typography module.' },
  { id: 'color-master', title: 'Color Master', description: 'Completed the Color & Contrast module.' },
  { id: 'poster-creator', title: 'Poster Creator', description: 'Saved your first poster to your portfolio.' },
  { id: 'course-complete', title: 'Course Complete', description: 'Completed all 6 Graphic Design Foundations modules.' },
];

export const DEFAULT_PROGRESS = {
  completedSteps: {},
  completedLessons: [],
  quizScores: {},
  badges: [],
  activityDays: [],
  portfolio: [],
  editorDraft: null,
  finalTaskDone: false,
};

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function computeStreak(days = []) {
  if (!days || days.length === 0) return 0;
  const unique = Array.from(new Set(days)).sort().reverse();
  let streak = 0;
  let cursor = new Date();
  const today = cursor.toISOString().slice(0, 10);
  if (unique[0] !== today) {
    cursor.setDate(cursor.getDate() - 1);
    const yesterday = cursor.toISOString().slice(0, 10);
    if (unique[0] !== yesterday) return 0;
  }
  for (let i = 0; i < unique.length; i++) {
    const expected = cursor.toISOString().slice(0, 10);
    if (unique[i] === expected) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useLocalStorage('ip_progress', DEFAULT_PROGRESS);

  const recordActivity = useCallback((state) => {
    const day = todayKey();
    const days = state.activityDays || [];
    return days.includes(day) ? days : [...days, day];
  }, []);

  const toggleStepDone = useCallback(
    (moduleId, stepIndex) => {
      setProgress((prev) => {
        const current = prev.completedSteps[moduleId] || [];
        const exists = current.includes(stepIndex);
        const updatedModuleSteps = exists
          ? current.filter((i) => i !== stepIndex)
          : [...current, stepIndex];
        return {
          ...prev,
          completedSteps: { ...prev.completedSteps, [moduleId]: updatedModuleSteps },
          activityDays: recordActivity(prev),
        };
      });
    },
    [setProgress, recordActivity]
  );

  const saveQuizScore = useCallback(
    (moduleId, score, total) => {
      setProgress((prev) => ({
        ...prev,
        quizScores: { ...prev.quizScores, [moduleId]: { score, total } },
        activityDays: recordActivity(prev),
      }));
    },
    [setProgress, recordActivity]
  );

  const completeLesson = useCallback(
    (moduleId) => {
      let newlyEarned = [];
      setProgress((prev) => {
        const completedLessons = prev.completedLessons.includes(moduleId)
          ? prev.completedLessons
          : [...prev.completedLessons, moduleId];

        const badges = new Set(prev.badges || []);
        if (completedLessons.length >= 1 && !badges.has('first-lesson')) {
          badges.add('first-lesson');
          newlyEarned.push('First Lesson');
        }
        if (moduleId === 'typography' && !badges.has('typography-pro')) {
          badges.add('typography-pro');
          newlyEarned.push('Typography Pro');
        }
        if (moduleId === 'color-contrast' && !badges.has('color-master')) {
          badges.add('color-master');
          newlyEarned.push('Color Master');
        }
        if (completedLessons.length >= 6 && !badges.has('course-complete')) {
          badges.add('course-complete');
          newlyEarned.push('Course Complete');
        }

        return {
          ...prev,
          completedLessons,
          badges: Array.from(badges),
          activityDays: recordActivity(prev),
        };
      });
      return newlyEarned;
    },
    [setProgress, recordActivity]
  );

  const savePosterToPortfolio = useCallback(
    ({ id, title, elements, background }) => {
      const now = new Date().toISOString();
      const thumbnail = generateThumbnail(elements, background);
      const altText = describePoster(elements, background);
      const posterId = id || `poster-${Date.now()}`;

      setProgress((prev) => {
        const existingIndex = prev.portfolio.findIndex((p) => p.id === posterId);
        const item = {
          id: posterId,
          title: title || 'Untitled Poster',
          createdAt: existingIndex >= 0 ? prev.portfolio[existingIndex].createdAt : now,
          updatedAt: now,
          elements,
          background,
          thumbnail,
          altText,
        };
        const nextPortfolio =
          existingIndex >= 0
            ? prev.portfolio.map((p, i) => (i === existingIndex ? item : p))
            : [item, ...prev.portfolio];

        const badges = new Set(prev.badges || []);
        badges.add('poster-creator');

        return {
          ...prev,
          portfolio: nextPortfolio,
          badges: Array.from(badges),
          finalTaskDone: elements.length >= 3 ? true : prev.finalTaskDone,
          activityDays: recordActivity(prev),
        };
      });

      return posterId;
    },
    [setProgress, recordActivity]
  );

  const renamePortfolioItem = useCallback(
    (id, newTitle) => {
      setProgress((prev) => ({
        ...prev,
        portfolio: prev.portfolio.map((p) =>
          p.id === id ? { ...p, title: newTitle, updatedAt: new Date().toISOString() } : p
        ),
      }));
    },
    [setProgress]
  );

  const duplicatePortfolioItem = useCallback(
    (id) => {
      setProgress((prev) => {
        const item = prev.portfolio.find((p) => p.id === id);
        if (!item) return prev;
        const copy = {
          ...item,
          id: `poster-${Date.now()}`,
          title: `${item.title} (Copy)`,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        return { ...prev, portfolio: [copy, ...prev.portfolio] };
      });
    },
    [setProgress]
  );

  const deletePortfolioItem = useCallback(
    (id) => {
      setProgress((prev) => ({
        ...prev,
        portfolio: prev.portfolio.filter((p) => p.id !== id),
      }));
    },
    [setProgress]
  );

  const saveEditorDraft = useCallback(
    (draft) => {
      setProgress((prev) => ({ ...prev, editorDraft: draft }));
    },
    [setProgress]
  );

  const exportProgressJSON = useCallback(() => {
    const data = JSON.stringify(progress, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'inclusive-pathways-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  }, [progress]);

  const importProgressJSON = useCallback(
    (jsonString) => {
      const parsed = JSON.parse(jsonString);
      setProgress({ ...DEFAULT_PROGRESS, ...parsed });
    },
    [setProgress]
  );

  const resetAllData = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, [setProgress]);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        streak: computeStreak(progress.activityDays),
        toggleStepDone,
        saveQuizScore,
        completeLesson,
        savePosterToPortfolio,
        renamePortfolioItem,
        duplicatePortfolioItem,
        deletePortfolioItem,
        saveEditorDraft,
        exportProgressJSON,
        importProgressJSON,
        resetAllData,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
