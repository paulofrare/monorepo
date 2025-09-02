import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import RecommendationType from '../RecommendationType';

jest.mock('../../../shared/Badge', () => {
  return function MockBadge({ children, isSelected, onClick, size }) {
    return (
      <button
        data-testid={`badge-${children}`}
        className={isSelected ? 'selected' : 'not-selected'}
        onClick={onClick}
        data-size={size}
      >
        {children}
      </button>
    );
  };
});

describe('RecommendationType Component', () => {
  const mockOnRecommendationTypeChange = jest.fn();
  const mockSelectedType = 'SingleProduct';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renderiza o título do tipo de recomendação', () => {
    render(
      <RecommendationType
        onRecommendationTypeChange={mockOnRecommendationTypeChange}
        selectedType={mockSelectedType}
      />
    );
    
    expect(screen.getByText('Tipo de Recomendação')).toBeInTheDocument();
  });

  test('renderiza a descrição do tipo de recomendação', () => {
    render(
      <RecommendationType
        onRecommendationTypeChange={mockOnRecommendationTypeChange}
        selectedType={mockSelectedType}
      />
    );
    
    expect(screen.getByText('Escolha como você quer receber as recomendações:')).toBeInTheDocument();
  });

  test('renderiza ambos os tipos de recomendação como badges', () => {
    render(
      <RecommendationType
        onRecommendationTypeChange={mockOnRecommendationTypeChange}
        selectedType={mockSelectedType}
      />
    );
    
    expect(screen.getByTestId('badge-Produto Único')).toBeInTheDocument();
    expect(screen.getByTestId('badge-Múltiplos Produtos')).toBeInTheDocument();
  });


  test('chama onRecommendationTypeChange com o valor correto quando clica em um tipo', () => {
    render(
      <RecommendationType
        onRecommendationTypeChange={mockOnRecommendationTypeChange}
        selectedType={mockSelectedType}
      />
    );
    
    const multipleProductsBadge = screen.getByTestId('badge-Múltiplos Produtos');
    fireEvent.click(multipleProductsBadge);
    
    expect(mockOnRecommendationTypeChange).toHaveBeenCalledWith('MultipleProducts');
  });

  test('chama onRecommendationTypeChange com SingleProduct quando clica em Produto Único', () => {
    render(
      <RecommendationType
        onRecommendationTypeChange={mockOnRecommendationTypeChange}
        selectedType={mockSelectedType}
      />
    );
    
    const singleProductBadge = screen.getByTestId('badge-Produto Único');
    fireEvent.click(singleProductBadge);
    
    expect(mockOnRecommendationTypeChange).toHaveBeenCalledWith('SingleProduct');
  });

  test('mantém a estrutura de dados correta para os tipos', () => {
    render(
      <RecommendationType
        onRecommendationTypeChange={mockOnRecommendationTypeChange}
        selectedType={mockSelectedType}
      />
    );
    
    const singleProductBadge = screen.getByTestId('badge-Produto Único');
    const multipleProductsBadge = screen.getByTestId('badge-Múltiplos Produtos');
    
    expect(singleProductBadge).toBeInTheDocument();
    expect(multipleProductsBadge).toBeInTheDocument();
  });
});
