import React from 'react';

const SubmitButton = ({ text, disabled = false, className = '' }) => {
  return (
    <button 
      type="submit" 
      disabled={disabled}
      className={`
        w-full bg-black text-white font-semibold py-4 px-8 rounded-lg
        text-lg transition-all duration-200 transform hover:scale-105
        hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed
        disabled:transform-none disabled:hover:shadow-lg
        ${className}
      `}
    >
      {text}
    </button>
  );
};

export default SubmitButton;
