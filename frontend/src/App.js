import React, { useState } from 'react';
import Form from './components/Form/Form';
import RecommendationModal from './components/RecommendationModal/RecommendationModal';

function App() {
  const [recommendations, setRecommendations] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleRecommendationsUpdate = (newRecommendations) => {
    setRecommendations(newRecommendations);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-[1200px]">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Recomendador de Produtos RD Station
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Selecione suas preferências e funcionalidades desejadas para receber recomendações personalizadas de produtos que melhor atendam às suas necessidades.
          </p>
        </div>
        
        <div className="w-full">
          <Form onRecommendationsUpdate={handleRecommendationsUpdate} />
        </div>
      </div>

      {isModalOpen && (
        <RecommendationModal 
          recommendations={recommendations} 
          onClose={closeModal} 
        />
      )}
    </div>
  );
}

export default App;
