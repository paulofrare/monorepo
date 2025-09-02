import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import RecommendationModal from '../RecommendationModal';

jest.mock('../../MessageModal', () => {
  return function MockMessageModal({ isOpen, onClose, type, title, message, icon }) {
    if (!isOpen) return null;
    return (
      <div data-testid="message-modal">
        <div data-testid="modal-title">{title}</div>
        <div data-testid="modal-message">{message}</div>
        <div data-testid="modal-icon">{icon}</div>
        <button onClick={onClose} data-testid="modal-close">Fechar</button>
      </div>
    );
  };
});

describe('RecommendationModal Component', () => {
  const mockOnClose = jest.fn();
  const mockRecommendations = [
    {
      id: 1,
      name: 'RD Station Marketing',
      category: 'Marketing Digital',
      features: ['Automação', 'Analytics', 'Email Marketing']
    },
    {
      id: 2,
      name: 'RD Station CRM',
      category: 'Gestão de Vendas',
      features: ['Pipeline', 'Relatórios', 'Integração']
    }
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renderiza o modal quando há recomendações', () => {
    render(<RecommendationModal recommendations={mockRecommendations} onClose={mockOnClose} />);
    
    expect(screen.getByText('Suas Recomendações (2)')).toBeInTheDocument();
  });

  test('renderiza o número correto de recomendações', () => {
    render(<RecommendationModal recommendations={mockRecommendations} onClose={mockOnClose} />);
    
    expect(screen.getByText('Suas Recomendações (2)')).toBeInTheDocument();
  });

  test('renderiza os nomes dos produtos', () => {
    render(<RecommendationModal recommendations={mockRecommendations} onClose={mockOnClose} />);
    
    expect(screen.getByText('RD Station Marketing')).toBeInTheDocument();
    expect(screen.getByText('RD Station CRM')).toBeInTheDocument();
  });

  test('renderiza as categorias dos produtos', () => {
    render(<RecommendationModal recommendations={mockRecommendations} onClose={mockOnClose} />);
    
    expect(screen.getByText('Marketing Digital')).toBeInTheDocument();
    expect(screen.getByText('Gestão de Vendas')).toBeInTheDocument();
  });

  test('renderiza as features dos produtos', () => {
    render(<RecommendationModal recommendations={mockRecommendations} onClose={mockOnClose} />);
    
    expect(screen.getByText('Automação')).toBeInTheDocument();
    expect(screen.getByText('Analytics')).toBeInTheDocument();
    expect(screen.getByText('Email Marketing')).toBeInTheDocument();
    expect(screen.getByText('Pipeline')).toBeInTheDocument();
    expect(screen.getByText('Relatórios')).toBeInTheDocument();
    expect(screen.getByText('Integração')).toBeInTheDocument();
  });

  test('marca o primeiro produto como recomendado', () => {
    render(<RecommendationModal recommendations={mockRecommendations} onClose={mockOnClose} />);
    
    expect(screen.getByText('Recomendado')).toBeInTheDocument();
  });

  test('não marca outros produtos como recomendado', () => {
    render(<RecommendationModal recommendations={mockRecommendations} onClose={mockOnClose} />);
    
    const recommendedBadges = screen.getAllByText('Recomendado');
    expect(recommendedBadges).toHaveLength(1);
  });

  test('chama onClose quando clica no botão fechar (×)', () => {
    render(<RecommendationModal recommendations={mockRecommendations} onClose={mockOnClose} />);
    
    const closeButton = screen.getByText('×');
    fireEvent.click(closeButton);
    
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  test('chama onClose quando clica no botão "Fechar"', () => {
    render(<RecommendationModal recommendations={mockRecommendations} onClose={mockOnClose} />);
    
    const closeButton = screen.getByText('Fechar');
    fireEvent.click(closeButton);
    
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  test('renderiza MessageModal quando não há recomendações', () => {
    render(<RecommendationModal recommendations={[]} onClose={mockOnClose} />);
    
    expect(screen.getByTestId('message-modal')).toBeInTheDocument();
    expect(screen.getByTestId('modal-title')).toHaveTextContent('Nenhuma recomendação encontrada');
    expect(screen.getByTestId('modal-message')).toHaveTextContent('Tente ajustar suas preferências e funcionalidades selecionadas.');
  });

  test('renderiza MessageModal quando recommendations é null', () => {
    render(<RecommendationModal recommendations={null} onClose={mockOnClose} />);
    
    expect(screen.getByTestId('message-modal')).toBeInTheDocument();
  });

  test('renderiza MessageModal quando recommendations é undefined', () => {
    render(<RecommendationModal recommendations={undefined} onClose={mockOnClose} />);
    
    expect(screen.getByTestId('message-modal')).toBeInTheDocument();
  });
});
