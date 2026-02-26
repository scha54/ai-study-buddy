import React from 'react';
import type { Step, Priority } from '../types';

interface Props {
  step: Step;
  onUpdate: (s: Step) => void;
  onDelete: () => void;
  moveUp: () => void;
  moveDown: () => void;
}

const priorities: Priority[] = ['Low', 'Medium', 'High'];

const StepItem: React.FC<Props> = ({ step, onUpdate, onDelete, moveUp, moveDown }) => {
  const handleChange = (field: keyof Step, value: any) => {
    onUpdate({ ...step, [field]: value });
  };

  return (
    <div className="step-item">
      <input
        type="checkbox"
        checked={step.completed}
        onChange={e => handleChange('completed', e.target.checked)}
      />
      <input
        className="title"
        value={step.title}
        onChange={e => handleChange('title', e.target.value)}
      />
      <input
        className="estimate"
        type="number"
        min={0}
        value={step.estimateMinutes}
        onChange={e => handleChange('estimateMinutes', parseInt(e.target.value) || 0)}
      />
      <select
        value={step.priority}
        onChange={e => handleChange('priority', e.target.value as Priority)}
      >
        {priorities.map(p => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>
      <button onClick={moveUp} aria-label="Move up">↑</button>
      <button onClick={moveDown} aria-label="Move down">↓</button>
      <button onClick={onDelete} aria-label="Delete step">✕</button>
    </div>
  );
};

export default StepItem;
