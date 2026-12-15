import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/Card';

export function NotFoundPage() {
  return (
    <Card className="stack" style={{ maxWidth: '600px', margin: '2rem auto', alignItems: 'flex-start' }}>
      <h1 tabIndex={-1}>Page Not Found (404)</h1>
      <p className="muted">
        The page you requested does not exist. Let’s get you back to a safe place.
      </p>
      <div className="flex-row">
        <Link to="/" className="btn btn-primary">
          Go Home
        </Link>
        <Link to="/dashboard" className="btn btn-secondary">
          Open Dashboard
        </Link>
      </div>
    </Card>
  );
}
