const getRecommendations = (
  formData = { selectedPreferences: [], selectedFeatures: [], selectedRecommendationType: '' },
  products
) => {
  if (!products || products.length === 0) {
    return [];
  }

  const { selectedPreferences = [], selectedFeatures = [], selectedRecommendationType = '' } = formData;

  // Calculo para a pontuação do produto baseado nas preferências e features
  const productsWithScores = products.map(product => {
    const preferenceMatches = selectedPreferences.filter(pref => 
      product.preferences.includes(pref)
    ).length;
    
    const featureMatches = selectedFeatures.filter(feature => 
      product.features.includes(feature)
    ).length;
    
    const totalScore = preferenceMatches + featureMatches;
    
    return {
      ...product,
      score: totalScore
    };
  });

  const validProducts = productsWithScores.filter(product => product.score > 0);

  if (validProducts.length === 0) {
    return [];
  }

  validProducts.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return 0;
  });

  if (selectedRecommendationType === 'SingleProduct') {
    // Para SingleProduct, retorna o produto com maior score
    const maxScore = validProducts[0].score;
    const productsWithMaxScore = validProducts.filter(product => product.score === maxScore);
    
    // em caso de empate, retorna o último produto com score máximo
    if (productsWithMaxScore.length > 1) {
      return [productsWithMaxScore[productsWithMaxScore.length - 1]];
    }
    
    // Se não há empate, retorna o primeiro (maior score)
    return [validProducts[0]];
  } else if (selectedRecommendationType === 'MultipleProducts') {
    return validProducts;
  }

  return validProducts;
};

export default { getRecommendations };
