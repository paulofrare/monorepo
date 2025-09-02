import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Features from '../Features';

jest.mock('../../../shared/Badge', () => {
  return function MockBadge({ children, isSelected, onClick }) {
    return (
      <button
        data-testid={`badge-${children}`}
        className={isSelected ? 'selected' : 'not-selected'}
        onClick={onClick}
      >
        {children}
      </button>
    );
  };
});

describe('Features Component', () => {
  const mockFeatures = ['Automação', 'Analytics', 'Email Marketing', 'Pipeline'];
  const mockOnFeatureChange = jest.fn();
  const mockSelectedFeatures = ['Automação'];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renderiza o título das funcionalidades', () => {
    render(
      <Features
        features={mockFeatures}
        onFeatureChange={mockOnFeatureChange}
        selectedFeatures={mockSelectedFeatures}
      />
    );
    
    expect(screen.getByText('Funcionalidades')).toBeInTheDocument();
  });

  test('renderiza a descrição das funcionalidades', () => {
    render(
      <Features
        features={mockFeatures}
        onFeatureChange={mockOnFeatureChange}
        selectedFeatures={mockSelectedFeatures}
      />
    );
    
    expect(screen.getByText('Selecione as funcionalidades que você precisa:')).toBeInTheDocument();
  });

  test('renderiza todas as funcionalidades como badges', () => {
    render(
      <Features
        features={mockFeatures}
        onFeatureChange={mockOnFeatureChange}
        selectedFeatures={mockSelectedFeatures}
      />
    );
    
    expect(screen.getByTestId('badge-Automação')).toBeInTheDocument();
    expect(screen.getByTestId('badge-Analytics')).toBeInTheDocument();
    expect(screen.getByTestId('badge-Email Marketing')).toBeInTheDocument();
    expect(screen.getByTestId('badge-Pipeline')).toBeInTheDocument();
  });


  test('chama onFeatureChange com nova lista quando clica em funcionalidade não selecionada', () => {
    render(
      <Features
        features={mockFeatures}
        onFeatureChange={mockOnFeatureChange}
        selectedFeatures={mockSelectedFeatures}
      />
    );
    
    const notSelectedBadge = screen.getByTestId('badge-Analytics');
    fireEvent.click(notSelectedBadge);
    
    expect(mockOnFeatureChange).toHaveBeenCalledWith(['Automação', 'Analytics']);
  });

  test('chama onFeatureChange removendo funcionalidade quando clica em funcionalidade já selecionada', () => {
    render(
      <Features
        features={mockFeatures}
        onFeatureChange={mockOnFeatureChange}
        selectedFeatures={mockSelectedFeatures}
      />
    );
    
    const selectedBadge = screen.getByTestId('badge-Automação');
    fireEvent.click(selectedBadge);
    
    expect(mockOnFeatureChange).toHaveBeenCalledWith([]);
  });

  test('renderiza com funcionalidades vazias', () => {
    render(
      <Features
        features={[]}
        onFeatureChange={mockOnFeatureChange}
        selectedFeatures={[]}
      />
    );
    
    expect(screen.getByText('Funcionalidades')).toBeInTheDocument();
    expect(screen.getByText('Selecione as funcionalidades que você precisa:')).toBeInTheDocument();
  });

  test('manipula múltiplas seleções corretamente', () => {
    render(
      <Features
        features={mockFeatures}
        onFeatureChange={mockOnFeatureChange}
        selectedFeatures={['Automação', 'Analytics']}
      />
    );
    
    const selectedBadge = screen.getByTestId('badge-Automação');
    fireEvent.click(selectedBadge);
    
    expect(mockOnFeatureChange).toHaveBeenCalledWith(['Analytics']);
  });

});
