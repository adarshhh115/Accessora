import React, { useState, useEffect } from 'react';
import { Button } from './Button';
import { Card } from './Card';

export function Quiz({ moduleId, questions = [], onCompleteQuiz }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [moduleId]);

  const handleSelect = (qIdx, optIdx) => {
    setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
    if (submitted) setSubmitted(false);
  };

  const score = questions.reduce(
    (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const passed = score >= 2;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    onCompleteQuiz?.(score, questions.length, passed);
  };

  return (
    <Card>
      <h2 style={{ marginBottom: '0.5rem' }}>Module Knowledge Check</h2>
      <p className="muted" style={{ marginTop: 0 }}>
        No time limit. Score at least 2 out of {questions.length} to pass, and retry anytime.
      </p>

      <form onSubmit={handleSubmit} className="stack">
        {questions.map((q, qIdx) => (
          <fieldset
            key={q.question}
            style={{
              border: '1px solid var(--color-border)',
              borderRadius: '10px',
              padding: '1rem',
              margin: 0,
            }}
          >
            <legend style={{ fontWeight: 700, padding: '0 0.35rem' }}>
              Question {qIdx + 1}: {q.question}
            </legend>
            <div className="stack" style={{ gap: '0.5rem', marginTop: '0.5rem' }}>
              {q.options.map((opt, optIdx) => (
                <label key={opt} className="checkbox-card">
                  <input
                    type="radio"
                    name={`quiz-${moduleId}-q-${qIdx}`}
                    checked={answers[qIdx] === optIdx}
                    onChange={() => handleSelect(qIdx, optIdx)}
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
            {submitted && (
              <div
                className={`badge ${answers[qIdx] === q.correctIndex ? 'badge-success' : 'badge-danger'}`}
                style={{ marginTop: '0.75rem', display: 'inline-flex' }}
                role="status"
              >
                <span aria-hidden="true">
                  {answers[qIdx] === q.correctIndex ? '✓' : '✕'}
                </span>
                <span>
                  {answers[qIdx] === q.correctIndex ? 'Correct: ' : 'Not quite: '}
                  {q.feedback}
                </span>
              </div>
            )}
          </fieldset>
        ))}

        <div className="flex-row">
          <Button type="submit" variant="primary">
            Submit quiz
          </Button>
          {submitted && (
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setAnswers({});
                setSubmitted(false);
              }}
            >
              Retry quiz
            </Button>
          )}
        </div>

        {submitted && (
          <div
            className={`badge ${passed ? 'badge-success' : 'badge-warning'}`}
            role="status"
            style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}
          >
            <span aria-hidden="true">{passed ? '✓' : '!'}</span>
            <span>
              Score: {score} / {questions.length} —{' '}
              {passed ? 'Passed! Great job.' : 'Need 2/3 to pass. Review and try again.'}
            </span>
          </div>
        )}
      </form>
    </Card>
  );
}
