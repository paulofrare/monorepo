import React from 'react';
import Badge from '../../shared/Badge';

const RecommendationType = ({ onRecommendationTypeChange, selectedType = '' }) => {
  const types = [
    { value: 'SingleProduct', label: 'Produto Único' },
    { value: 'MultipleProducts', label: 'Múltiplos Produtos' }
  ];

  const handleTypeSelect = (type) => {
    onRecommendationTypeChange(type);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold text-gray-900 text-center">Tipo de Recomendação</h2>
      <p className="text-gray-600 text-center">Escolha como você quer receber as recomendações:</p>
      
      <span className="block w-full h-[1px] bg-gray-200"></span>

      <div className="flex gap-4 justify-center">
        {types.map((type) => (
          <Badge
            key={type.value}
            isSelected={selectedType === type.value}
            onClick={() => handleTypeSelect(type.value)}
            size="large"
          >
            {type.label}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default RecommendationType;
