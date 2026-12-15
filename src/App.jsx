import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { PreferencesProvider, usePreferences } from './context/PreferencesContext';
import { ProgressProvider } from './context/ProgressContext';
import { AnnouncerProvider, useAnnouncer } from './context/AnnouncerContext';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';
import { useSpeech } from './hooks/useSpeech';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AccessibilityToolbar } from './components/AccessibilityToolbar';
import { HelpModal } from './components/HelpModal';
import { LandingPage } from './pages/LandingPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { DashboardPage } from './pages/DashboardPage';
import { CourseOverviewPage } from './pages/CourseOverviewPage';
import { LessonPage } from './pages/LessonPage';
import { EditorPage } from './pages/EditorPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { SettingsPage } from './pages/SettingsPage';
import { NotFoundPage } from './pages/NotFoundPage';

const ROUTE_TITLES = {
  '/': 'Home — Inclusive Pathways',
  '/onboarding': 'Accessibility Onboarding — Inclusive Pathways',
  '/dashboard': 'Student Dashboard — Inclusive Pathways',
  '/course': 'Course Overview — Inclusive Pathways',
  '/editor': 'Poster Editor — Inclusive Pathways',
  '/portfolio': 'Portfolio — Inclusive Pathways',
  '/settings': 'Accessibility Settings — Inclusive Pathways',
};

function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const { preferences, increaseTextSize, decreaseTextSize } = usePreferences();
  const { announce } = useAnnouncer();
  const { supported, speak, stop } = useSpeech();

  const [a11yOpen, setA11yOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  // Move focus to page h1 and announce route title on navigation
  useEffect(() => {
    const title =
      ROUTE_TITLES[location.pathname] ||
      (location.pathname.startsWith('/course/')
        ? 'Lesson — Inclusive Pathways'
        : 'Inclusive Pathways');
    document.title = title;
    const timer = window.setTimeout(() => {
      const h1 = document.querySelector('main h1');
      if (h1) {
        if (!h1.hasAttribute('tabindex')) h1.setAttribute('tabindex', '-1');
        h1.focus({ preventScroll: false });
      }
      announce(`Navigated to ${title}`);
    }, 30);
    return () => window.clearTimeout(timer);
  }, [location.pathname, announce]);

  const handleReadPage = useCallback(() => {
    if (!supported) {
      announce('Text-to-speech is not supported in this browser.', true);
      return;
    }
    const main = document.getElementById('main-content');
    const text = main ? main.innerText : '';
    speak(text.slice(0, 2500), preferences.ttsRate);
  }, [supported, speak, preferences.ttsRate, announce]);

  useKeyboardShortcuts({
    enabled: preferences.keyboardShortcuts,
    onNavigate: navigate,
    onHelp: () => setHelpOpen(true),
    onIncreaseText: () => {
      increaseTextSize();
      announce('Text size increased');
    },
    onDecreaseText: () => {
      decreaseTextSize();
      announce('Text size decreased');
    },
    onReadPage: handleReadPage,
    onEscape: () => {
      stop();
      setA11yOpen(false);
      setHelpOpen(false);
    },
  });

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar onOpenHelp={() => setHelpOpen(true)} />

      <main id="main-content" className="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/course" element={<CourseOverviewPage />} />
          <Route path="/course/:moduleId" element={<LessonPage />} />
          <Route path="/editor" element={<EditorPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />

      <AccessibilityToolbar
        isOpen={a11yOpen}
        onOpen={() => setA11yOpen(true)}
        onClose={() => setA11yOpen(false)}
        onReadPage={handleReadPage}
      />

      <HelpModal isOpen={helpOpen} onClose={() => setHelpOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AnnouncerProvider>
        <PreferencesProvider>
          <ProgressProvider>
            <AppShell />
          </ProgressProvider>
        </PreferencesProvider>
      </AnnouncerProvider>
    </HashRouter>
  );
}
