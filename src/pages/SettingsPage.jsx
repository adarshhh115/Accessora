import React from 'react';
import { Card } from '../components/Card';
import { AccessibilityControls } from '../components/AccessibilityControls';

export function SettingsPage() {
  return (
    <div className="stack" style={{ maxWidth: '820px', margin: '0 auto' }}>
      <div className="page-header">
        <h1 tabIndex={-1}>Accessibility Settings</h1>
        <p className="lead">
          All preferences save automatically to your browser and apply across every page.
        </p>
      </div>
      <Card>
        <AccessibilityControls showReset />
      </Card>
    </div>
  );
}
