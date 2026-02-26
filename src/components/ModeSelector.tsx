import React from 'react';
import type { Mode } from '../types';

interface Props {
  mode: Mode;
  setMode: (m: Mode) => void;
}

const ModeSelector: React.FC<Props> = ({ mode, setMode }) => {
  return (
    <div className="mode-selector">
      <label>Mode:</label>
      <select value={mode} onChange={e => setMode(e.target.value as Mode)}>
        <option value="Lazy">Lazy</option>
        <option value="Balanced">Balanced</option>
        <option value="Thorough">Thorough</option>
      </select>
    </div>
  );
};

export default ModeSelector;
