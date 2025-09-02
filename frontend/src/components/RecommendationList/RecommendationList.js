import React from 'react';

function RecommendationList({ recommendations }) {
  // Trata casos onde recommendations pode ser null, undefined ou não ser um array
  const hasRecommendations = recommendations && Array.isArray(recommendations) && recommendations.length > 0;

  return (
    <div>
      <h2 className="text-lg font-bold mb-4">Lista de Recomendações:</h2>

      {!hasRecommendations && <p>Nenhuma recomendação encontrada.</p>}

      {hasRecommendations && (
        <ul>
          {recommendations.map((recommendation, index) => (
            <li key={index} className="mb-2">
              {recommendation.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default RecommendationList;
