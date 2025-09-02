// Preferences.js

import React from 'react';
import Badge from '../../shared/Badge';

const Preferences = ({ preferences, onPreferenceChange, selectedPreferences = [] }) => {
  const handlePreferenceToggle = (preference) => {
    const newSelected = selectedPreferences.includes(preference)
      ? selectedPreferences.filter(p => p !== preference)
      : [...selectedPreferences, preference];
    
    onPreferenceChange(newSelected);
  };

  return (
    <div className="space-y-4 mb-[80px]">
      <h2 className="text-3xl font-semibold text-gray-900 text-center">Preferências</h2>
      <p className="text-gray-600 text-center">Selecione as preferências que melhor descrevem suas necessidades:</p>

      <span className="block w-full h-[1px] bg-gray-200"></span>
      
      <div className="flex flex-wrap gap-4 justify-center">
        {preferences.map((preference) => (
          <Badge
            key={preference}
            isSelected={selectedPreferences.includes(preference)}
            onClick={() => handlePreferenceToggle(preference)}
          >
            {preference}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default Preferences;
