import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import MessageModal from '../MessageModal';

describe('MessageModal Component', () => {
  const defaultProps = {
    isOpen: true,
    onClose: jest.fn(),
    type: 'error',
    title: 'Título Teste',
    message: 'Mensagem de teste',
    icon: '🚨'
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('não renderiza quando isOpen é false', () => {
    render(<MessageModal {...defaultProps} isOpen={false} />);
    
    expect(screen.queryByTestId('message-modal')).not.toBeInTheDocument();
  });

  test('renderiza quando isOpen é true', () => {
    render(<MessageModal {...defaultProps} />);
    
    expect(screen.getByTestId('message-modal')).toBeInTheDocument();
  });

  test('renderiza a mensagem personalizada', () => {
    render(<MessageModal {...defaultProps} message="Mensagem personalizada" />);
    
    expect(screen.getByText('Mensagem personalizada')).toBeInTheDocument();
  });

  test('chama onClose quando clica no botão fechar', () => {
    const mockOnClose = jest.fn();
    render(<MessageModal {...defaultProps} onClose={mockOnClose} />);
    
    const closeButton = screen.getByText('×');
    fireEvent.click(closeButton);
    
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  test('chama onClose quando clica no botão "Fechar"', () => {
    const mockOnClose = jest.fn();
    render(<MessageModal {...defaultProps} onClose={mockOnClose} />);
    
    const closeButton = screen.getByText('Fechar');
    fireEvent.click(closeButton);
    
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });


});
