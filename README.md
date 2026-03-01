# Test Frontend 2

Aplicação frontend desenvolvida com Vue 3, Vite, Vue Router e Vuetify.

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 16 ou superior) - [Baixar](https://nodejs.org/)
- **npm** (geralmente incluído com Node.js) ou **yarn**

Para verificar se estão instalados, execute no terminal:

```bash
node --version
npm --version
```

## 🚀 Instalação

1. Clone o repositório ou navegue até a pasta do projeto
2. Instale as dependências do projeto:

```bash
npm install
```

Ou se preferir usar yarn:

```bash
yarn install
```

## 💻 Rodar em Desenvolvimento

Para iniciar o servidor de desenvolvimento com hot-reload:

```bash
npm run dev
```

Ou com yarn:

```bash
yarn dev
```

O aplicativo estará disponível em `http://localhost:5173` (ou porta indicada no terminal).

**Características do modo desenvolvimento:**

- Hot Module Replacement (HMR) ativo - alterações refletem instantaneamente
- Relatórios de erros no navegador
- Melhor experiência de desenvolvimento

## 🔨 Compilar para Produção

Para gerar a build otimizada para produção:

```bash
npm run build
```

Ou com yarn:

```bash
yarn build
```

A build será gerada no diretório `dist/` com arquivos otimizados e minificados, prontos para deploy.

## 👀 Visualizar Build em Produção

Para testar localmente a versão de produção antes de fazer deploy:

```bash
npm run preview
```

Ou com yarn:

```bash
yarn preview
```

Isso inicia um servidor local servindo os arquivos do build de produção.

## 🧪 Testes

Este projeto atualmente não possui testes configurados. Para adicionar testes, você pode:

### Opção 1: Adicionar Vitest

```bash
npm install -D vitest
```

Depois criar arquivo de configuração `vite.config.js`:

```javascript
import { defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  test: {
    environment: "jsdom",
  },
});
```

### Opção 2: Usar Jest

```bash
npm install -D jest @vue/vue3-jest
```

## 📦 Dependências do Projeto

- **Vue 3** - Framework progressivo JavaScript
- **Vue Router** - Roteamento para aplicações Single Page
- **Vuetify** - Componentes Material Design
- **Vite** - Build tool e dev server ultrarrápido
- **@mdi/font** - Ícones Material Design

## 📁 Estrutura do Projeto

```
src/
├── App.vue              # Componente raiz
├── main.js             # Ponto de entrada da aplicação
├── style.css           # Estilos globais
├── assets/             # Arquivos estáticos
├── components/         # Componentes reutilizáveis
│   ├── SearchForm.vue
│   └── VideoList.vue
├── router/             # Configuração de rotas
│   └── index.js
├── services/           # Serviços e APIs
│   └── youtubeService.js
└── views/              # Componentes de página
    ├── Home.vue
    └── Detail.vue
```

## 🌐 Variáveis de Ambiente

As variáveis de ambiente são gerenciadas através de um arquivo `.env` na raiz do projeto.

### Configuração Inicial

1. Copie o arquivo de exemplo:

```bash
cp .env.example .env
```

Ou no **Windows (PowerShell)**:

```powershell
Copy-Item .env.example .env
```

2. Edite o arquivo `.env` e adicione seus valores reais (nunca versione este arquivo!)

### Variáveis Disponíveis

Confira o arquivo [.env.example](.env.example) para ver todas as variáveis disponíveis e necessárias.

### Acessar Variáveis no Código

```javascript
// Acesar variáveis de ambiente no código
const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;

// Todas as variáveis VITE_ são automaticamente disponíveis
console.log(import.meta.env.VITE_YOUTUBE_API_KEY);
```

**Nota:** Apenas variáveis prefixadas com `VITE_` são expostas ao cliente. Variáveis sem o prefixo são privadas do servidor.

## 🛠️ Comandos Disponíveis

| Comando           | Descrição                                |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Inicia o servidor de desenvolvimento     |
| `npm run build`   | Compila a aplicação para produção        |
| `npm run preview` | Visualiza a build de produção localmente |

## 🚢 Deploy

Após executar `npm run build`, a pasta `dist/` contém todos os arquivos prontos para produção. Você pode fazer deploy em:

- **Vercel** - Integração automática com Git
- **Netlify** - Deploy simples com Git ou CLI
- **GitHub Pages** - Hosting gratuito
- **Qualquer servidor web** - Copie os arquivos de `dist/`
