import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import LearnerDashboard from './LearnerDashboard';

describe('LearnerDashboard Component', () => {
  it('renders dashboard title properly', () => {
    render(<LearnerDashboard />);
    expect(screen.getByText(/Sprint Ticket #2: Learner Dashboard Scaffolding/i)).toBeInTheDocument();
  });
});