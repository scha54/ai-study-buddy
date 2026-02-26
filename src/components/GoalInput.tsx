import React from 'react';

interface Props {
  goal: string;
  setGoal: (g: string) => void;
  onSubmit: () => void;
  loading: boolean;
}

const GoalInput: React.FC<Props> = ({ goal, setGoal, onSubmit, loading }) => {
  return (
    <div className="goal-input">
      <label htmlFor="goal">Enter your goal:</label>
      <input
        id="goal"
        type="text"
        value={goal}
        onChange={e => setGoal(e.target.value)}
        disabled={loading}
        maxLength={200}
      />
      <button onClick={onSubmit} disabled={loading || goal.trim() === ''}>
        {loading ? 'Generating...' : 'Generate steps'}
      </button>
    </div>
  );
};

export default GoalInput;
