import React from 'react';
import StepItem from './StepItem';
import type { Step } from '../types';

interface Props {
  steps: Step[];
  setSteps: (s: Step[]) => void;
}

const StepList: React.FC<Props> = ({ steps, setSteps }) => {
  const update = (index: number, step: Step) => {
    const newSteps = [...steps];
    newSteps[index] = step;
    setSteps(newSteps);
  };

  const deleteAt = (index: number) => {
    const newSteps = [...steps];
    newSteps.splice(index, 1);
    setSteps(newSteps);
  };

  const move = (from: number, to: number) => {
    if (to < 0 || to >= steps.length) return;
    const newSteps = [...steps];
    const [moved] = newSteps.splice(from, 1);
    newSteps.splice(to, 0, moved);
    setSteps(newSteps);
  };

  const addStep = () => {
    const newStep: Step = {
      id: Date.now().toString(),
      title: 'New step',
      estimateMinutes: 30,
      priority: 'Medium',
      completed: false,
    };
    setSteps([...steps, newStep]);
  };

  return (
    <div className="step-list">
      {steps.map((s, i) => (
        <StepItem
          key={s.id}
          step={s}
          onUpdate={step => update(i, step)}
          onDelete={() => deleteAt(i)}
          moveUp={() => move(i, i - 1)}
          moveDown={() => move(i, i + 1)}
        />
      ))}
      <button onClick={addStep}>Add step</button>
    </div>
  );
};

export default StepList;
