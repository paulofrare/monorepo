import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Badge from '../Badge';

describe('Badge Component', () => {
  const defaultProps = {
    children: 'Badge Teste'
  };

  test('renderiza o conteúdo do badge', () => {
    render(<Badge {...defaultProps} />);
    
    expect(screen.getByText('Badge Teste')).toBeInTheDocument();
  });

  test('renderiza como span quando não há onClick', () => {
    render(<Badge {...defaultProps} />);
    
    const badge = screen.getByText('Badge Teste');
    expect(badge.tagName).toBe('SPAN');
  });

  test('chama onClick quando clicado', () => {
    const mockOnClick = jest.fn();
    render(<Badge {...defaultProps} onClick={mockOnClick} />);
    
    const badge = screen.getByText('Badge Teste');
    fireEvent.click(badge);
    
    expect(mockOnClick).toHaveBeenCalledTimes(1);
  });



});
