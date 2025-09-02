# Recomendador de Produtos RD Station

Um sistema inteligente de recomendação de produtos que utiliza algoritmos de pontuação para sugerir as melhores soluções da RD Station baseadas nas preferências e necessidades dos usuários.

## 🚀 Visão Geral

Este projeto implementa um sistema de recomendação de produtos que analisa as preferências e funcionalidades desejadas pelos usuários para sugerir os produtos RD Station mais adequados. O sistema utiliza um algoritmo de pontuação baseado em correspondência de características e pode retornar tanto produtos únicos quanto múltiplas opções.

## 🏗️ Arquitetura do Projeto

O projeto está estruturado como um **monorepo** utilizando **Lerna** para gerenciar múltiplos pacotes:

```
monorepo/
├── frontend/          # Aplicação React.js
├── backend/           # API REST com json-server
```

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React.js** - Biblioteca para construção de interfaces
- **Tailwind CSS** - Framework CSS utilitário para design responsivo
- **Axios** - Cliente HTTP para comunicação com a API
- **React Testing Library** - Framework de testes para componentes React
- **Jest** - Framework de testes JavaScript

### Backend
- **json-server** - Servidor REST API para desenvolvimento
- **Node.js** - Runtime JavaScript

### Ferramentas de Desenvolvimento
- **Lerna** - Gerenciador de monorepos
- **Yarn** - Gerenciador de pacotes
- **ESLint** - Linter para qualidade de código

## 🎯 Estratégia de Recomendações

### Algoritmo de Pontuação

O sistema utiliza um algoritmo inteligente que calcula a pontuação de cada produto baseado em:

1. **Correspondência de Preferências**: Cada preferência do usuário que corresponde ao produto adiciona 1 ponto
2. **Correspondência de Funcionalidades**: Cada funcionalidade desejada que o produto oferece adiciona 1 ponto
3. **Pontuação Total**: Soma das correspondências de preferências e funcionalidades

### Lógica de Seleção

#### SingleProduct
- Retorna o produto com **maior pontuação**
- Em caso de empate, retorna o **último produto** com pontuação máxima
- Garante que apenas produtos com pontuação > 0 sejam considerados

#### MultipleProducts
- Retorna **todos os produtos** ordenados por pontuação (decrescente)
- Inclui apenas produtos com pontuação > 0
- Permite ao usuário comparar múltiplas opções

## 📋 Pré-requisitos

- **Node.js**: Versão 18.3 ou superior
- **Yarn**: Versão 1.22.22 ou superior

### Instalação do Node.js

#### Usando `n` (Node Version Manager):
```bash
npm install -g n
n 18.3
```

#### Usando `nvm` (Node Version Manager):
```bash
nvm install 18.3
nvm use 18.3
```

## 🚀 Como Executar o Projeto

### 1. Clone o Repositório
```bash
git clone <URL_DO_REPOSITORIO>
cd monorepo
```

### 2. Instalação das Dependências

#### Opção 1: Script Automatizado (Recomendado)
```bash
# No Windows (PowerShell)
./install.sh

# No Linux/Mac
chmod +x install.sh
./install.sh
```

#### Opção 2: Instalação Manual
```bash
# Instalar dependências raiz
yarn install

# Instalar dependências do backend
cd backend
yarn install

# Instalar dependências do frontend
cd ../frontend
yarn install

# Voltar para o diretório raiz
cd ..
```

### 3. Executar o Projeto

#### Desenvolvimento Completo (Frontend + Backend)
```bash
yarn dev
```

#### Executar Apenas o Frontend
```bash
yarn start:frontend
```

#### Executar Apenas o Backend
```bash
yarn start:backend
```

#### Executar Todos os Serviços
```bash
yarn start
```

### 4. Acessar a Aplicação

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **API Products**: http://localhost:3001/products

## 🧪 Executando Testes

```bash
# Executar testes do frontend
cd frontend
yarn test

# Executar testes com coverage
yarn test --coverage
```

## 🎨 Interface do Usuário

A aplicação oferece uma interface intuitiva com:

- **Formulário de Preferências**: Seleção de funcionalidades e preferências desejadas
- **Tipo de Recomendação**: Escolha entre produto único ou múltiplas opções
- **Lista de Recomendações**: Exibição ordenada por relevância
- **Modal de Detalhes**: Informações completas sobre cada produto
- **Design Responsivo**: Interface adaptável para diferentes dispositivos

## 🔍 Funcionalidades Principais

1. **Sistema de Pontuação Inteligente**: Algoritmo que avalia a compatibilidade entre usuário e produto
2. **Recomendações Personalizadas**: Baseadas em preferências e funcionalidades específicas
3. **Múltiplos Tipos de Resultado**: Produto único ou lista completa de opções
4. **Interface Intuitiva**: Formulário simples e resultados claros
5. **Testes Automatizados**: Cobertura de testes para funcionalidades críticas

## 🚧 Desenvolvimento

### Adicionando Novos Produtos

Para adicionar novos produtos, edite o arquivo `backend/db.json`:

```json
{
  "id": 5,
  "name": "Novo Produto",
  "category": "Categoria",
  "preferences": ["Preferência 1", "Preferência 2"],
  "features": ["Funcionalidade 1", "Funcionalidade 2"]
}
```

### Modificando o Algoritmo

O algoritmo de recomendação está em `frontend/src/services/recommendation.service.js`. Você pode:

- Ajustar pesos para diferentes tipos de correspondência
- Adicionar novos critérios de avaliação
- Implementar filtros adicionais
