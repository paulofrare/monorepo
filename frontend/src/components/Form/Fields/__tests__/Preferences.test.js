import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Preferences from '../Preferences';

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

describe('Preferences Component', () => {
  const mockPreferences = ['Marketing Digital', 'Vendas', 'Automação'];
  const mockOnPreferenceChange = jest.fn();
  const mockSelectedPreferences = ['Marketing Digital'];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renderiza o título das preferências', () => {
    render(
      <Preferences
        preferences={mockPreferences}
        onPreferenceChange={mockOnPreferenceChange}
        selectedPreferences={mockSelectedPreferences}
      />
    );
    
    expect(screen.getByText('Preferências')).toBeInTheDocument();
  });

  test('renderiza a descrição das preferências', () => {
    render(
      <Preferences
        preferences={mockPreferences}
        onPreferenceChange={mockOnPreferenceChange}
        selectedPreferences={mockSelectedPreferences}
      />
    );
    
    expect(screen.getByText('Selecione as preferências que melhor descrevem suas necessidades:')).toBeInTheDocument();
  });

  test('renderiza todas as preferências como badges', () => {
    render(
      <Preferences
        preferences={mockPreferences}
        onPreferenceChange={mockOnPreferenceChange}
        selectedPreferences={mockSelectedPreferences}
      />
    );
    
    expect(screen.getByTestId('badge-Marketing Digital')).toBeInTheDocument();
    expect(screen.getByTestId('badge-Vendas')).toBeInTheDocument();
    expect(screen.getByTestId('badge-Automação')).toBeInTheDocument();
  });


  test('chama onPreferenceChange com nova lista quando clica em preferência não selecionada', () => {
    render(
      <Preferences
        preferences={mockPreferences}
        onPreferenceChange={mockOnPreferenceChange}
        selectedPreferences={mockSelectedPreferences}
      />
    );
    
    const notSelectedBadge = screen.getByTestId('badge-Vendas');
    fireEvent.click(notSelectedBadge);
    
    expect(mockOnPreferenceChange).toHaveBeenCalledWith(['Marketing Digital', 'Vendas']);
  });

  test('chama onPreferenceChange removendo preferência quando clica em preferência já selecionada', () => {
    render(
      <Preferences
        preferences={mockPreferences}
        onPreferenceChange={mockOnPreferenceChange}
        selectedPreferences={mockSelectedPreferences}
      />
    );
    
    const selectedBadge = screen.getByTestId('badge-Marketing Digital');
    fireEvent.click(selectedBadge);
    
    expect(mockOnPreferenceChange).toHaveBeenCalledWith([]);
  });

  test('renderiza com preferências vazias', () => {
    render(
      <Preferences
        preferences={[]}
        onPreferenceChange={mockOnPreferenceChange}
        selectedPreferences={[]}
      />
    );
    
    expect(screen.getByText('Preferências')).toBeInTheDocument();
    expect(screen.getByText('Selecione as preferências que melhor descrevem suas necessidades:')).toBeInTheDocument();
  });

  test('manipula múltiplas seleções corretamente', () => {
    render(
      <Preferences
        preferences={mockPreferences}
        onPreferenceChange={mockOnPreferenceChange}
        selectedPreferences={['Marketing Digital', 'Vendas']}
      />
    );
    
    const selectedBadge = screen.getByTestId('badge-Marketing Digital');
    fireEvent.click(selectedBadge);
    
    expect(mockOnPreferenceChange).toHaveBeenCalledWith(['Vendas']);
  });
});
