import React from 'react';

interface Props {
  message: string;
  onClose: () => void;
}

const Toast: React.FC<Props> = ({ message, onClose }) => (
  <div className="toast" role="alert">
    {message}
    <button onClick={onClose} aria-label="Close">
      ×
    </button>
  </div>
);

export default Toast;
