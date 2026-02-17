import React from 'react';

const Toast = ({ message, type = 'success' }) => {
  return (
    <div
      className={`px-4 py-3 rounded-lg shadow-lg text-white animate-pulse ${
        type === 'success' ? 'bg-green-500' : 'bg-red-500'
      }`}
    >
      {message}
    </div>
  );
};

export default Toast;
