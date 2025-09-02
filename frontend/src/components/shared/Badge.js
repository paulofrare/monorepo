import React from 'react';

const Badge = ({ 
  children, 
  isSelected = false, 
  onClick, 
  className = '', 
  size = 'default' 
}) => {
  const baseClasses = `
    px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
    ${isSelected 
      ? 'bg-black text-white shadow-lg transform scale-100' 
      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:shadow-md'
    }
  `;

  const sizeClasses = {
    small: 'px-3 py-1.5 text-xs',
    default: 'px-4 py-2 text-sm',
    large: 'px-6 py-3 text-base'
  };

  const classes = `${baseClasses} ${sizeClasses[size]} ${className}`;

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={classes}
      >
        {children}
      </button>
    );
  }

  return (
    <span className={classes}>
      {children}
    </span>
  );
};

export default Badge;
