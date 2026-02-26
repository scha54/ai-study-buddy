import React, { useState } from 'react';
import type { Plan } from '../types';

interface Props {
  currentPlan: Plan | null;
  savePlan: (plan: Plan) => void;
  loadPlan: (plan: Plan) => void;
  deletePlan: (id: string) => void;
}

const PlanManager: React.FC<Props> = ({ currentPlan, savePlan, loadPlan }) => {
  const [name, setName] = useState(currentPlan?.name || '');

  const handleSave = () => {
    if (!currentPlan) return;
    savePlan({ ...currentPlan, name, createdAt: new Date().toISOString() });
  };

  return (
    <div className="plan-manager">
      <div>
        <label>Plan name:</label>
        <input value={name} onChange={e => setName(e.target.value)} />
        <button onClick={handleSave} disabled={!currentPlan || name.trim() === ''}>
          Save plan
        </button>
      </div>
      {currentPlan && (
        <button
          onClick={() => {
            if (currentPlan) loadPlan(currentPlan);
          }}
        >
          Reload current
        </button>
      )}
    </div>
  );
};

export default PlanManager;
