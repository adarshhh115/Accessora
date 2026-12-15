import React from 'react';
import { Card } from './Card';

export function VisualInstructionCard({ visualCard }) {
  if (!visualCard) return null;

  const renderSvg = () => {
    switch (visualCard.svgType) {
      case 'pillars':
        return (
          <svg viewBox="0 0 480 150" role="img" aria-label={visualCard.caption}>
            <rect x="10" y="15" width="140" height="120" rx="12" fill="#0B1F44" />
            <text x="80" y="65" fill="#F5B700" fontSize="16" fontWeight="bold" textAnchor="middle">1. Purpose</text>
            <text x="80" y="92" fill="#FFFFFF" fontSize="13" textAnchor="middle">Why it exists</text>

            <rect x="170" y="15" width="140" height="120" rx="12" fill="#14336B" />
            <text x="240" y="65" fill="#F5B700" fontSize="16" fontWeight="bold" textAnchor="middle">2. Audience</text>
            <text x="240" y="92" fill="#FFFFFF" fontSize="13" textAnchor="middle">Who reads it</text>

            <rect x="330" y="15" width="140" height="120" rx="12" fill="#1E4FA3" />
            <text x="400" y="65" fill="#F5B700" fontSize="16" fontWeight="bold" textAnchor="middle">3. Message</text>
            <text x="400" y="92" fill="#FFFFFF" fontSize="13" textAnchor="middle">One clear idea</text>
          </svg>
        );
      case 'alignment':
        return (
          <svg viewBox="0 0 480 160" role="img" aria-label={visualCard.caption}>
            <rect x="15" y="10" width="200" height="140" rx="10" fill="#F7F9FC" stroke="#B91C1C" strokeWidth="2" />
            <text x="115" y="30" fill="#B91C1C" fontSize="13" fontWeight="bold" textAnchor="middle">Scattered</text>
            <rect x="30" y="45" width="75" height="20" fill="#94A3B8" />
            <rect x="110" y="75" width="80" height="20" fill="#94A3B8" />
            <rect x="45" y="110" width="90" height="20" fill="#94A3B8" />

            <rect x="265" y="10" width="200" height="140" rx="10" fill="#EAF0FA" stroke="#0F766E" strokeWidth="2" />
            <text x="365" y="30" fill="#0F766E" fontSize="13" fontWeight="bold" textAnchor="middle">Aligned Grid</text>
            <line x1="290" y1="40" x2="290" y2="138" stroke="#F5B700" strokeWidth="3" strokeDasharray="4 4" />
            <rect x="290" y="45" width="140" height="22" rx="4" fill="#0B1F44" />
            <rect x="290" y="77" width="120" height="20" rx="4" fill="#1E4FA3" />
            <rect x="290" y="107" width="100" height="20" rx="4" fill="#1E4FA3" />
          </svg>
        );
      case 'typography':
        return (
          <svg viewBox="0 0 480 150" role="img" aria-label={visualCard.caption}>
            <rect x="15" y="12" width="450" height="126" rx="12" fill="#F7F9FC" stroke="#CBD5E1" strokeWidth="2" />
            <text x="35" y="52" fill="#0B1F44" fontSize="28" fontWeight="bold">Main Headline (Read First)</text>
            <text x="35" y="84" fill="#1E4FA3" fontSize="18" fontWeight="600">Subheading — Date and Location</text>
            <text x="35" y="112" fill="#3D4F6B" fontSize="14">Body text: Short, left-aligned sentences for comfortable reading.</text>
          </svg>
        );
      case 'contrast':
        return (
          <svg viewBox="0 0 480 140" role="img" aria-label={visualCard.caption}>
            <rect x="15" y="15" width="210" height="110" rx="12" fill="#FFFFFF" stroke="#0F766E" strokeWidth="3" />
            <text x="120" y="62" fill="#0B1F44" fontSize="20" fontWeight="bold" textAnchor="middle">PASS 16.4:1</text>
            <text x="120" y="92" fill="#0F766E" fontSize="14" fontWeight="bold" textAnchor="middle">✓ Navy on White</text>

            <rect x="255" y="15" width="210" height="110" rx="12" fill="#E2E8F0" stroke="#B91C1C" strokeWidth="3" />
            <text x="360" y="62" fill="#94A3B8" fontSize="20" fontWeight="bold" textAnchor="middle">FAIL 2.1:1</text>
            <text x="360" y="92" fill="#B91C1C" fontSize="14" fontWeight="bold" textAnchor="middle">✕ Low Contrast</text>
          </svg>
        );
      case 'shapes':
        return (
          <svg viewBox="0 0 480 150" role="img" aria-label={visualCard.caption}>
            <rect x="20" y="15" width="440" height="120" rx="12" fill="#EAF0FA" stroke="#1E4FA3" strokeWidth="2" />
            <rect x="40" y="32" width="280" height="54" rx="8" fill="#0B1F44" />
            <text x="58" y="65" fill="#FFFFFF" fontSize="18" fontWeight="bold">Banner Shape Behind Text</text>
            <circle cx="395" cy="75" r="36" fill="#F5B700" />
            <text x="395" y="80" fill="#0B1F44" fontSize="14" fontWeight="bold" textAnchor="middle">NEW</text>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 480 140" role="img" aria-label={visualCard.caption}>
            <rect x="15" y="12" width="450" height="116" rx="12" fill="#0B1F44" />
            <text x="40" y="48" fill="#F5B700" fontSize="18" fontWeight="bold">✓ 1. Clear Headline &amp; Purpose</text>
            <text x="40" y="78" fill="#FFFFFF" fontSize="16">✓ 2. Aligned Elements &amp; Passing Contrast</text>
            <text x="40" y="106" fill="#FFFFFF" fontSize="16">✓ 3. Saved to Portfolio (3+ Elements)</text>
          </svg>
        );
    }
  };

  return (
    <Card tint>
      <h3 style={{ marginBottom: '0.5rem' }}>{visualCard.title}</h3>
      <div style={{ background: '#FFFFFF', borderRadius: '10px', padding: '0.75rem', border: '1px solid var(--color-border)' }}>
        {renderSvg()}
      </div>
      <p className="muted" style={{ marginBottom: 0, marginTop: '0.65rem' }}>
        {visualCard.caption}
      </p>
    </Card>
  );
}
