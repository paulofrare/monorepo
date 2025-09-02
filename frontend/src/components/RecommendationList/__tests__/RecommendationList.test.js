import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import RecommendationList from '../RecommendationList';

describe('RecommendationList Component', () => {
  const mockRecommendations = [
    { name: 'RD Station Marketing' },
    { name: 'RD Station CRM' },
    { name: 'RD Station Analytics' }
  ];

  test('renderiza o título da lista', () => {
    render(<RecommendationList recommendations={mockRecommendations} />);
    
    expect(screen.getByText('Lista de Recomendações:')).toBeInTheDocument();
  });

  test('renderiza todas as recomendações', () => {
    render(<RecommendationList recommendations={mockRecommendations} />);
    
    expect(screen.getByText('RD Station Marketing')).toBeInTheDocument();
    expect(screen.getByText('RD Station CRM')).toBeInTheDocument();
    expect(screen.getByText('RD Station Analytics')).toBeInTheDocument();
  });

  test('renderiza mensagem quando não há recomendações', () => {
    render(<RecommendationList recommendations={[]} />);
    
    expect(screen.getByText('Nenhuma recomendação encontrada.')).toBeInTheDocument();
  });

  test('renderiza mensagem quando recommendations é undefined', () => {
    render(<RecommendationList recommendations={undefined} />);
    
    expect(screen.getByText('Nenhuma recomendação encontrada.')).toBeInTheDocument();
  });

  test('renderiza mensagem quando recommendations é null', () => {
    render(<RecommendationList recommendations={null} />);
    
    expect(screen.getByText('Nenhuma recomendação encontrada.')).toBeInTheDocument();
  });

  test('renderiza com uma única recomendação', () => {
    const singleRecommendation = [{ name: 'RD Station Marketing' }];
    render(<RecommendationList recommendations={singleRecommendation} />);
    
    expect(screen.getByText('RD Station Marketing')).toBeInTheDocument();
    expect(screen.queryByText('Nenhuma recomendação encontrada.')).not.toBeInTheDocument();
  });

});
