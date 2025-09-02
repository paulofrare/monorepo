import React from 'react';
import Badge from '../../shared/Badge';

const Features = ({ features, onFeatureChange, selectedFeatures = [] }) => {
  const handleFeatureToggle = (feature) => {
    const newSelected = selectedFeatures.includes(feature)
      ? selectedFeatures.filter(f => f !== feature)
      : [...selectedFeatures, feature];
    
    onFeatureChange(newSelected);
  };

  return (
    <div className="space-y-4 !mb-[80px]">
      <h2 className="text-3xl font-semibold text-gray-900 text-center">Funcionalidades</h2>
      <p className="text-gray-600 text-center">Selecione as funcionalidades que você precisa:</p>

      <span className="block w-full h-[1px] bg-gray-200"></span>
      
      <div className="flex flex-wrap gap-3 justify-center">
        {features.map((feature) => (
          <Badge
            key={feature}
            isSelected={selectedFeatures.includes(feature)}
            onClick={() => handleFeatureToggle(feature)}
          >
            {feature}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default Features;
