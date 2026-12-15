import React from 'react';

export function ProgressBar({ value = 0, max = 100, label = 'Progress' }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div className="progress-wrap">
      <div className="flex-between" style={{ marginBottom: '0.35rem' }}>
        <span style={{ fontWeight: 600 }}>{label}</span>
        <span aria-hidden="true" style={{ fontWeight: 700 }}>{pct}%</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
