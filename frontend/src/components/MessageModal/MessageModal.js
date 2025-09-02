import React from 'react';

const MessageModal = ({ 
  isOpen, 
  onClose, 
  type = 'error',
  title, 
  message, 
  icon = null 
}) => {
  if (!isOpen) return null;

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const getIcon = () => {
    if (icon) return icon;
    
    switch (type) {
      case 'error':
        return '❌';
      case 'empty':
        return '😕';
      case 'info':
        return 'ℹ️';
      default:
        return '💬';
    }
  };

  const getTitle = () => {
    if (title) return title;
    
    switch (type) {
      case 'error':
        return 'Erro';
      case 'empty':
        return 'Nenhuma recomendação encontrada';
      case 'info':
        return 'Informação';
      default:
        return 'Mensagem';
    }
  };

  const getMessage = () => {
    if (message) return message;
    
    switch (type) {
      case 'error':
        return 'Ocorreu um erro. Tente novamente.';
      case 'empty':
        return 'Tente ajustar suas preferências e funcionalidades selecionadas.';
      case 'info':
        return 'Informação importante para você.';
      default:
        return 'Mensagem do sistema.';
    }
  };

  const modalTitle = getTitle();

  return (
    <div 
      data-testid="message-modal"
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={handleOverlayClick}
    >
      <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">{modalTitle}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
            >
              ×
            </button>
          </div>
          
          <div className="text-center py-8">
            <div className="text-6xl mb-4">{getIcon()}</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {modalTitle}
            </h3>
            <p className="text-gray-600">
              {getMessage()}
            </p>
          </div>
          
          <div className="flex justify-center">
            <button
              onClick={onClose}
              className="bg-black text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageModal;
