import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/Card';
import { Accordion } from '../components/Accordion';

const LEARNING_MODES = [
  {
    title: 'Read & Listen',
    desc: 'Clean typography with built-in Text-to-Speech, speed control, and dyslexia-friendly font options.',
  },
  {
    title: 'Step-by-Step',
    desc: 'One focused step at a time with large buttons, progress checklists, and plain-language summaries.',
  },
  {
    title: 'Captions & Transcripts',
    desc: 'Interactive slide player with live captions, highlighted transcripts, and visual instruction cards.',
  },
  {
    title: 'Audio Descriptions',
    desc: 'Every diagram and poster includes a clear spoken and written description of layout, shapes, and colors.',
  },
];

const FAQS = [
  {
    question: 'Do I need any prior design experience?',
    answer: 'No. Inclusive Pathways starts with the basics—purpose, alignment, typography, and color—using plain language.',
  },
  {
    question: 'Do I need an account or internet API keys?',
    answer: 'No. Everything runs locally in your browser and saves safely to localStorage with zero accounts or fees.',
  },
  {
    question: 'Can I use the Poster Editor with only a keyboard?',
    answer: 'Yes. Every element can be selected with Tab or the Layers list, moved with arrow keys or Move buttons, and edited with labeled controls.',
  },
  {
    question: 'How do disability profiles work?',
    answer: 'Choosing a profile in Onboarding or Settings automatically sets helpful defaults (like captions, larger text, or simple mode), and you can customize any setting anytime.',
  },
];

export function LandingPage() {
  return (
    <div className="stack" style={{ gap: 'var(--section-gap)' }}>
      {/* Hero */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="stack">
          <span className="badge" style={{ alignSelf: 'flex-start' }}>
            Accessible Graphic Design Platform
          </span>
          <h1 id="hero-heading" tabIndex={-1} style={{ margin: 0, fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Learn graphic design your way
          </h1>
          <p className="lead">
            A calm, keyboard-first design course and poster studio built for blind, low-vision, Deaf, motor, and neurodivergent learners.
          </p>
          <div className="flex-row">
            <Link to="/onboarding" className="btn btn-primary">
              Get started
            </Link>
            <Link to="/course" className="btn btn-secondary">
              See the course
            </Link>
          </div>
        </div>

        <Card tint aria-label="Course preview summary">
          <h2 style={{ fontSize: '1.25rem' }}>Graphic Design Foundations</h2>
          <ul className="stack" style={{ paddingLeft: '1.25rem', margin: '0.75rem 0' }}>
            <li>6 bite-sized modules with quizzes</li>
            <li>Interactive Poster Editor with WCAG contrast checker</li>
            <li>Live Accessibility Toolbar on every page</li>
            <li>Save &amp; export PNG posters to your portfolio</li>
          </ul>
          <Link to="/editor" className="btn btn-warm">
            Try Poster Editor
          </Link>
        </Card>
      </section>

      {/* 4 Learning Modes */}
      <section aria-labelledby="modes-heading">
        <h2 id="modes-heading">4 Inclusive Learning Modes</h2>
        <div className="grid-4">
          {LEARNING_MODES.map((m) => (
            <Card key={m.title}>
              <h3 style={{ fontSize: '1.1rem' }}>{m.title}</h3>
              <p className="muted" style={{ marginBottom: 0 }}>
                {m.desc}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section aria-labelledby="how-heading">
        <h2 id="how-heading">How It Works</h2>
        <div className="grid-3">
          <Card>
            <span className="badge">Step 1</span>
            <h3 style={{ marginTop: '0.75rem' }}>Set your preferences</h3>
            <p className="muted" style={{ marginBottom: 0 }}>
              Choose your text size, contrast theme, captions, or audio preferences in a quick 4-step setup.
            </p>
          </Card>
          <Card>
            <span className="badge">Step 2</span>
            <h3 style={{ marginTop: '0.75rem' }}>Learn in your mode</h3>
            <p className="muted" style={{ marginBottom: 0 }}>
              Switch between reading, step-by-step cards, captioned slides, or audio descriptions anytime.
            </p>
          </Card>
          <Card>
            <span className="badge">Step 3</span>
            <h3 style={{ marginTop: '0.75rem' }}>Design &amp; export</h3>
            <p className="muted" style={{ marginBottom: 0 }}>
              Build posters with keyboard, command bar, or mouse, check contrast automatically, and export PNGs.
            </p>
          </Card>
        </div>
      </section>

      {/* Accessibility Promise */}
      <section aria-labelledby="promise-heading">
        <Card tint>
          <h2 id="promise-heading">Our Accessibility Promise</h2>
          <p style={{ marginBottom: 0 }}>
            Every control in Inclusive Pathways is built with semantic HTML, visible 3px focus rings, full keyboard navigation, WCAG AA contrast across all themes, and zero time limits.
          </p>
        </Card>
      </section>

      {/* Sample Testimonials */}
      <section aria-labelledby="testimonials-heading">
        <h2 id="testimonials-heading">Learner Stories (Sample)</h2>
        <div className="grid-3">
          <Card>
            <p style={{ marginTop: 0 }}>
              “Having audio descriptions and keyboard nudging in the poster editor let me design my first event flyer independently.”
            </p>
            <footer className="muted">— Maya R., Sample Learner</footer>
          </Card>
          <Card>
            <p style={{ marginTop: 0 }}>
              “Step-by-step mode with the Verdana dyslexia font made typography click without feeling overwhelmed.”
            </p>
            <footer className="muted">— Sam K., Sample Learner</footer>
          </Card>
          <Card>
            <p style={{ marginTop: 0 }}>
              “Every lesson has a clear transcript and visual card, so I never miss a single concept.”
            </p>
            <footer className="muted">— Jordan T., Sample Learner</footer>
          </Card>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading">
        <h2 id="faq-heading">Frequently Asked Questions</h2>
        <Accordion items={FAQS} />
      </section>
    </div>
  );
}
