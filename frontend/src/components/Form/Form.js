// Form.js

import React from 'react';
import { Preferences, Features, RecommendationType } from './Fields';
import { SubmitButton } from './SubmitButton';
import useProducts from '../../hooks/useProducts';
import useForm from '../../hooks/useForm';
import useRecommendations from '../../hooks/useRecommendations';

function Form({ onRecommendationsUpdate }) {
  const { preferences, features, products } = useProducts();
  const { formData, handleChange } = useForm({
    selectedPreferences: [],
    selectedFeatures: [],
    selectedRecommendationType: '',
  });

  const { getRecommendations, recommendations } = useRecommendations(products);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.selectedRecommendationType) {
      alert('Por favor, selecione um tipo de recomendação');
      return;
    }

    const dataRecommendations = getRecommendations(formData);
    
    if (onRecommendationsUpdate) {
      onRecommendationsUpdate(dataRecommendations);
    }
  };

  return (
    <div className="w-full">
      <form
        className="w-full bg-white rounded-xl border border-gray-200 p-8"
        onSubmit={handleSubmit}
      >
        <div className="space-y-8">
          <Preferences
            preferences={preferences}
            onPreferenceChange={(selected) =>
              handleChange('selectedPreferences', selected)
            }
            selectedPreferences={formData.selectedPreferences}
          />
          
          <Features
            features={features}
            onFeatureChange={(selected) =>
              handleChange('selectedFeatures', selected)
            }
            selectedFeatures={formData.selectedFeatures}
          />
          
          <RecommendationType
            onRecommendationTypeChange={(selected) =>
              handleChange('selectedRecommendationType', selected)
            }
            selectedType={formData.selectedRecommendationType}
          />
          
          <div className="pt-4">
            <SubmitButton text="Obter Recomendações" />
          </div>
        </div>
      </form>
    </div>
  );
}

export default Form;
