import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, renderHook, act } from '@testing-library/react';
import { HashRouter } from 'react-router-dom';
import App from '../App';
import { PreferencesProvider, usePreferences } from '../context/PreferencesContext';
import { ProgressProvider, useProgress } from '../context/ProgressContext';
import { AnnouncerProvider } from '../context/AnnouncerContext';
import { OnboardingPage } from '../pages/OnboardingPage';
import { Quiz } from '../components/Quiz';
import { MODULES } from '../data/course';
import { getContrastRatio, meetsWCAGAA, pickAccessibleTextColor } from '../utils/contrast';
import { useUndoRedo } from '../hooks/useUndoRedo';

function renderWithProviders(ui) {
  return render(
    <HashRouter>
      <AnnouncerProvider>
        <PreferencesProvider>
          <ProgressProvider>{ui}</ProgressProvider>
        </PreferencesProvider>
      </AnnouncerProvider>
    </HashRouter>
  );
}

describe('Inclusive Pathways Core Tests', () => {
  it('1. Skip link exists as the first focusable element', () => {
    render(<App />);
    const skipLink = screen.getByRole('link', { name: /skip to main content/i });
    expect(skipLink).toBeInTheDocument();
    expect(skipLink).toHaveAttribute('href', '#main-content');
  });

  it('2. Preferences persist in localStorage and apply attributes on html', () => {
    const { result } = renderHook(() => usePreferences(), {
      wrapper: ({ children }) => <PreferencesProvider>{children}</PreferencesProvider>,
    });

    act(() => {
      result.current.updatePreference('contrast', 'high');
      result.current.updatePreference('textSize', '150');
    });

    const saved = JSON.parse(window.localStorage.getItem('ip_preferences'));
    expect(saved.contrast).toBe('high');
    expect(saved.textSize).toBe('150');
    expect(document.documentElement.getAttribute('data-contrast')).toBe('high');
    expect(document.documentElement.getAttribute('data-text-size')).toBe('150');
  });

  it('3. Onboarding validates that name is required on step 1', () => {
    renderWithProviders(<OnboardingPage />);
    const nextBtn = screen.getByRole('button', { name: /next/i });
    fireEvent.click(nextBtn);
    expect(screen.getByRole('alert')).toHaveTextContent(/please enter your name/i);

    const nameInput = screen.getByLabelText(/your name/i);
    fireEvent.change(nameInput, { target: { value: 'Alex' } });
    fireEvent.click(nextBtn);
    expect(screen.getByText(/step 2:/i)).toBeInTheDocument();
  });

  it('4. Quiz scoring evaluates answers and shows pass feedback', () => {
    const mod = MODULES[0];
    let recorded = null;
    render(
      <Quiz
        moduleId={mod.id}
        questions={mod.quiz}
        onCompleteQuiz={(score, total, passed) => {
          recorded = { score, total, passed };
        }}
      />
    );

    mod.quiz.forEach((q) => {
      const correctOption = q.options[q.correctIndex];
      const radio = screen.getByRole('radio', { name: correctOption });
      fireEvent.click(radio);
    });

    fireEvent.click(screen.getByRole('button', { name: /submit quiz/i }));
    expect(recorded).toEqual({ score: 3, total: 3, passed: true });
    expect(screen.getByText(/Score: 3 \/ 3/i)).toBeInTheDocument();
  });

  it('5. Progress saves completed lessons and awards badges', () => {
    const { result } = renderHook(() => useProgress(), {
      wrapper: ({ children }) => <ProgressProvider>{children}</ProgressProvider>,
    });

    act(() => {
      result.current.completeLesson('what-is-design');
    });

    expect(result.current.progress.completedLessons).toContain('what-is-design');
    expect(result.current.progress.badges).toContain('first-lesson');
    const saved = JSON.parse(window.localStorage.getItem('ip_progress'));
    expect(saved.completedLessons).toContain('what-is-design');
  });

  it('6. Contrast ratio helper computes WCAG AA pass/fail and picks accessible color', () => {
    const navyOnWhite = getContrastRatio('#0B1F44', '#FFFFFF');
    expect(navyOnWhite).toBeGreaterThan(15);
    expect(meetsWCAGAA(navyOnWhite)).toBe(true);

    const lightGrayOnWhite = getContrastRatio('#CCCCCC', '#FFFFFF');
    expect(meetsWCAGAA(lightGrayOnWhite)).toBe(false);

    expect(pickAccessibleTextColor('#0B1F44')).toBe('#FFFFFF');
    expect(pickAccessibleTextColor('#FFFFFF')).toBe('#0B1F44');
  });

  it('7. Undo/Redo hook tracks state history accurately', () => {
    const { result } = renderHook(() => useUndoRedo({ count: 0 }));

    act(() => result.current.set({ count: 1 }));
    act(() => result.current.set({ count: 2 }));
    expect(result.current.state.count).toBe(2);

    act(() => result.current.undo());
    expect(result.current.state.count).toBe(1);

    act(() => result.current.redo());
    expect(result.current.state.count).toBe(2);
  });

  it('8. Portfolio save and delete persist in progress state', () => {
    const { result } = renderHook(() => useProgress(), {
      wrapper: ({ children }) => <ProgressProvider>{children}</ProgressProvider>,
    });

    let id;
    act(() => {
      id = result.current.savePosterToPortfolio({
        title: 'Accessibility Flyer',
        elements: [
          { id: '1', type: 'text', text: 'Hello', x: 10, y: 10, width: 100, height: 40, color: '#0B1F44' },
          { id: '2', type: 'rect', x: 20, y: 60, width: 100, height: 50, fill: '#1E4FA3' },
          { id: '3', type: 'circle', x: 150, y: 60, width: 50, height: 50, fill: '#F5B700' },
        ],
        background: '#FFFFFF',
      });
    });

    expect(result.current.progress.portfolio).toHaveLength(1);
    expect(result.current.progress.portfolio[0].title).toBe('Accessibility Flyer');
    expect(result.current.progress.finalTaskDone).toBe(true);

    act(() => {
      result.current.deletePortfolioItem(id);
    });
    expect(result.current.progress.portfolio).toHaveLength(0);
  });
});
