import React, { useState } from 'react';
import Form from './components/Form/Form';
import RecommendationList from './components/RecommendationList/RecommendationList';

function App() {
  const [recommendations, setRecommendations] = useState([]);

  const handleRecommendationsUpdate = (newRecommendations) => {
    setRecommendations(newRecommendations);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4">
            Recomendador de Produtos RD Station
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Bem-vindo ao Recomendador de Produtos RD Station. Aqui você pode encontrar uma variedade de produtos da RD Station, 
            cada um projetado para atender às necessidades específicas do seu negócio. De CRM a Marketing, de Conversas a 
            Inteligência Artificial, temos uma solução para ajudar você a alcançar seus objetivos.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          <div className="space-y-6">
            <div className="text-center lg:text-left">
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                Selecione suas Preferências
              </h2>
              <p className="text-muted-foreground">
                Use o formulário abaixo para selecionar suas preferências e funcionalidades desejadas e receba recomendações personalizadas.
              </p>
            </div>
            <Form onRecommendationsUpdate={handleRecommendationsUpdate} />
          </div>
          
          <div className="space-y-6">
            <div className="text-center lg:text-left">
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                Suas Recomendações
              </h2>
              <p className="text-muted-foreground">
                Aqui estão os produtos que melhor atendem às suas necessidades.
              </p>
            </div>
            <RecommendationList recommendations={recommendations} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
