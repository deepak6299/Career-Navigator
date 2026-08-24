import React, { useState } from 'react';
import { TicketTwoState } from './types';

export const LearnerDashboard: React.FC = () => {
  const [state, setState] = useState<TicketTwoState>({
    isLoading: false,
    error: null,
    progressData: null,
  });

  return (
    <div className="learner-dashboard-container">
      <h2>Sprint Ticket #2: Learner Dashboard Scaffolding</h2>
      <p>Core logic and types setup in progress.</p>
    </div>
  );
};

export default LearnerDashboard;