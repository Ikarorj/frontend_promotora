# Frontend Promotora

Aplicação frontend moderna em React para gerenciamento de promotoras com autenticação segura, validação de dados e roteamento protegido.

---

## 🏗️ Estrutura do Projeto

```
src/
├── assets/              # Arquivos estáticos (imagens, ícones, etc)
├── components/          # Componentes React reutilizáveis (vazio no momento)
├── config/              # Arquivos de configuração da aplicação
├── constants/           # Constantes globais da aplicação
├── contexts/            # Context API para gerenciamento de estado
│   └── authContext.tsx  # Contexto de autenticação (token, login, logout)
├── hooks/               # Hooks personalizados customizados
├── models/              # Tipagens e interfaces TypeScript
│   └── userModels.ts    # Modelos de usuário
├── routes/              # Configuração de rotas e proteção
│   ├── appRoutes.tsx    # Definição das rotas da aplicação
│   └── protectedRoute.tsx # Componente de rota protegida
├── services/            # Camada de serviços (API e validação)
│   ├── api.ts           # Cliente Axios com requisições HTTP
│   ├── auth.ts          # Funções de autenticação
│   ├── authService.ts   # Serviço completo de autenticação
│   └── validationService.ts # Validações (email, etc)
├── styles/              # Arquivos CSS globais e por página
│   └── auth.css         # Estilos da página de login
├── tests/               # Testes unitários e de integração
│   ├── appRoutes.test.tsx
│   ├── loginView.test.tsx
│   ├── setupTests.ts
│   ├── useLoginViewModel.test.tsx
│   └── validationService.test.ts
├── types/               # Tipos TypeScript customizados
│   └── useRole.ts       # Tipagens de roles e permissões
├── viewModels/          # Lógica de componentes (hooks)
│   └── useLoginViewModel.ts # Hook com lógica do login
├── views/               # Páginas/telas da aplicação
│   ├── loginView.tsx    # Página de login
│   └── dashboardView.tsx # Dashboard após autenticação
├── App.tsx              # Componente raiz da aplicação
├── index.css            # Estilos globais
├── main.tsx             # Ponto de entrada React
└── vite-env.d.ts        # Tipos para variáveis de ambiente Vite
```

---

## 📦 Dependências

### Dependências de Produção

| Pacote | Versão | Descrição |
|--------|--------|-----------|
| **react** | ^19.2.6 | Biblioteca UI para componentes |
| **react-dom** | ^19.2.6 | Renderização de componentes React no DOM |
| **react-router-dom** | ^7.15.1 | Roteamento de páginas e proteção de rotas |
| **axios** | ^1.16.1 | Cliente HTTP para requisições à API |
| **dotenv** | ^17.4.2 | Carregamento de variáveis de ambiente |

### Dependências de Desenvolvimento

| Pacote | Versão | Descrição |
|--------|--------|-----------|
| **typescript** | ~6.0.2 | Suporte a TypeScript |
| **vite** | ^8.0.12 | Build tool e dev server |
| **@vitejs/plugin-react** | ^6.0.1 | Plugin React para Vite |
| **jest** | ^30.4.2 | Framework de testes |
| **@testing-library/react** | ^16.3.2 | Utilidades para testar componentes React |
| **@testing-library/jest-dom** | ^6.9.1 | Matchers DOM para Jest |
| **ts-jest** | ^29.4.10 | Integração TypeScript com Jest |
| **eslint** | ^10.3.0 | Linter para JavaScript/TypeScript |
| **typescript-eslint** | ^8.59.2 | Suporte ESLint para TypeScript |
| **eslint-plugin-react-hooks** | ^7.1.1 | Validação de hooks React |
| **eslint-plugin-react-refresh** | ^0.5.2 | Validação de Fast Refresh |

---

## 📁 Explicação Detalhada dos Arquivos Principais

### **Core**

- **App.tsx**: Componente raiz que renderiza as rotas da aplicação
- **main.tsx**: Ponto de entrada da aplicação React
- **index.css**: Estilos globais

### **Contextos & Estado**

- **authContext.tsx**
  - Provider de autenticação que gerencia token e estado autenticado
  - Hooks: `useAuth()` para consumir contexto em qualquer componente
  - Persiste token no localStorage
  - Funções: `login()`, `logout()`

### **Rotas**

- **appRoutes.tsx**
  - Define as rotas: `/` (login) e `/dashboard` (protegida)
  - Envolve com `BrowserRouter` e `AuthProvider`

- **protectedRoute.tsx**
  - Componente que protege rotas
  - Verifica autenticação e redireciona para login se necessário
  - Mostra loading enquanto valida token

### **Services**

- **api.ts**
  - Cliente Axios configurado com baseURL do `.env`
  - Função `loginRequest()` para fazer requisição de login

- **authService.ts**
  - Serviço que encapsula chamadas de autenticação
  - Função `forgotPasswordRequest()` para recuperação de senha

- **auth.ts**
  - Wrapper que consome `loginRequest()` do api.ts

- **validationService.ts**
  - Validação de CPF com formatação
  - Função `formatCpf()`: formata CPF em tempo real
  - Função `validateCpf()`: valida digitos verificadores

### **Views (Páginas)**

- **loginView.tsx**
  - Página de login com formulário
  - Integrada com `useLoginViewModel`
  - Suporta recuperação de senha
  - Mostra mensagens de erro e sucesso

- **dashboardView.tsx**
  - Página protegida após autenticação
  - Acessível apenas com token válido

### **ViewModels (Lógica)**

- **useLoginViewModel.ts**
  - Hook que contém toda lógica de login
  - Gerencia estado de email, senha, loading, erros
  - Integrado com `useAuth()` e `useNavigate()`
  - Suporta recuperação de senha

### **Modelos & Tipos**

- **userModels.ts**: Interfaces/tipos de usuário
- **useRole.ts**: Tipos de roles e permissões

### **Configurações**

- **vite.config.ts**: Configuração do Vite com plugin React
- **jest.config.ts**: Configuração de testes com ts-jest
- **eslint.config.js**: Configuração de linting para TypeScript e React
- **tsconfig.json**: Configuração do compilador TypeScript

---

## 🚀 Scripts Disponíveis

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build de produção
npm run preview

# Executar testes
npm run test

# Validar código com ESLint
npm run lint
```

---

## 🔐 Autenticação

### Fluxo de Autenticação

1. **Login**: Usuário insere email e senha na `LoginView`
2. **Validação**: `useLoginViewModel` valida dados e envia requisição via `authService`
3. **Resposta**: API retorna token JWT
4. **Armazenamento**: Token é salvo no localStorage via `AuthProvider`
5. **Proteção**: `ProtectedRoute` verifica se usuário tem token antes de acessar dashboard
6. **Logout**: Token é removido do localStorage

### Variáveis de Ambiente

Crie arquivo `.env` na raiz do projeto:

```env
VITE_API_URL=http://localhost:3000/api
```

---

## 🧪 Testes

A aplicação conta com testes unitários e de integração:

- **appRoutes.test.tsx**: Testes de roteamento
- **loginView.test.tsx**: Testes de componente login
- **useLoginViewModel.test.tsx**: Testes do hook
- **validationService.test.ts**: Testes de validação

```bash
# Executar testes
npm run test

# Testes com coverage
npm run test -- --coverage
```

---

## 🔧 Configuração de Desenvolvimento

### Pré-requisitos

- Node.js 18+ 
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone <seu-repo>

# Instale as dependências
npm install

# Crie o arquivo .env
cp .env.example .env

# Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

---

## 📐 Arquitetura & Padrões

### Padrões Utilizados

- **MVVM**: Com ViewModels em hooks (`useLoginViewModel`)
- **Context API**: Gerenciamento de estado global de autenticação
- **Custom Hooks**: Lógica reutilizável em componentes
- **Protected Routes**: Segurança de rotas autenticadas
- **Service Layer**: Separação de concerns com services

### Fluxo de Dados

```
View (LoginView) 
  ↓
ViewModel (useLoginViewModel - Hook)
  ↓
Service (authService)
  ↓
API (axios)
  ↓
Backend
```

---

## 🎨 Estilização

- **CSS puro**: Arquivos CSS organizados por página/componente
- **Global**: index.css com estilos globais
- **Por página**: auth.css para estilos de autenticação

---

## 📝 Guia de Testes

Para mais detalhes sobre testes, consulte [TESTING_GUIDE.md](TESTING_GUIDE.md)

---

## 🤝 Contribuindo

1. Crie uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
2. Commit suas mudanças (`git commit -m 'Add MinhaFeature'`)
3. Push para a branch (`git push origin feature/MinhaFeature`)
4. Abra um Pull Request

---

## 📄 Licença

Este projeto está sob licença MIT.

---

## 📞 Suporte

Para dúvidas ou problemas, abra uma issue no repositório ou entre em contato com o time de desenvolvimento.
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
