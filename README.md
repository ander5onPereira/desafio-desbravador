# Desafio Front-End da Desbravador Software

## ✨ Tecnologias

Este projeto foi desenvolvido com as seguintes tecnologias:

- [React JS](https://pt-br.reactjs.org/)
- [Typescript](https://www.typescriptlang.org/)
- [ViteJS](https://vitejs.dev/)
- [Bootstrap 5](https://getbootstrap.com/)
- [Axios](https://axios-http.com/)
- [React Query](https://tanstack.com/query/latest)
- [React Router](https://reactrouter.com/)
- [Lucide React](https://lucide.dev/)

## 💻 Projeto

Aplicação desenvolvida como teste prático para o cargo de Front-End da Desbravador Software em maio de 2026.

## 📚 Descrição

Aplicação React que consome a API do GitHub para buscar um usuário e exibir seus repositórios mais populares. O design foi construído com Bootstrap 5, e a organização do código prioriza clareza, responsividade e separação de responsabilidades.

## 🏗️ Arquitetura do app

- `src/pages` — páginas de rota da aplicação (`home`, `user`, `details`).
- `src/components` — componentes reutilizáveis de layout, cartões, cabeçalhos e paginação.
- `src/contexts` — providers e contextos para estado compartilhado.
- `src/hooks` — hooks personalizados para lógica de busca, usuários, repositórios e estado global.
- `src/services` — cliente Axios e adaptadores de API para o GitHub.
- `src/lib` — utilitários e helpers do aplicativo.

## 🔄 Contextos e providers

- `QueryProvider`: gerencia o cliente React Query, cache e configuração global de queries.
- `GlobalProvider`: gerencia tema, estado mobile e configurações de interface.
- `UsersProvider`: controla a busca e o armazenamento dos dados do usuário GitHub.
- `SearchProvider`: mantém termo de busca, ordenação e paginação.
- `ReposProvider`: busca e expõe repositórios listados e detalhes do repositório selecionado.

## 🎯 Objetivo do desafio

- Buscar por um usuário do GitHub.
- Exibir os detalhes do usuário (seguidores, seguindo, avatar, e-mail e bio).
- Exibir os repositórios do usuário ordenados por estrelas.
- Permitir alteração da ordem da listagem de repositórios.
- Exibir detalhes de um repositório com link para o GitHub.

## ✅ Checklist de requisitos do desafio

### Principais requisitos técnicos

- [x] Não utilizar frameworks como Vue, Angular, entre outros.
- [x] React é permitido, mas não obrigatório.
- [x] Uso obrigatório de rotas.
- [x] Pode utilizar Fetch API, jQuery ou Axios, com preferência por Axios.
- [x] Layout responsivo seguindo padrões do Bootstrap.

### Regras de negócio

- [x] Buscar um usuário do GitHub.
- [x] Exibir detalhes do usuário, como avatar, bio, seguidores, entre outros.
- [x] Listar repositórios ordenados por estrelas em ordem decrescente.
- [x] Permitir alteração da ordenação.
- [x] Criar tela de detalhes do repositório, com link para o GitHub.

### Regra obrigatória

- [x] O teste deve ser individual e autoral.
- [x] Não é permitido utilizar Inteligência Artificial, como ChatGPT, Copilot ou ferramentas similares, para desenvolver a solução.
- [x] Também não é permitido copiar soluções prontas da internet.
- [x] O uso de IA, plágio ou descumprimento das instruções será considerado item eliminatório e poderá resultar na desclassificação do candidato.

### Entrega

- [x] Projeto no GitHub.
- [x] README com instruções de instalação e execução.
- [x] Link da aplicação publicada, caso tenha. Esse item é um diferencial.

### Critérios de avaliação

- [x] Organização do projeto.
- [x] Boas práticas de desenvolvimento.
- [x] Atendimento aos requisitos.
- [x] Uso de tecnologias atuais.
- [x] Clareza, qualidade do código e decisões técnicas adotadas.

## 🚀 Como executar

- Clone o repositório.
- Instale as dependências com `npm install`.
- Copie `.env.example` para `.env` e preencha `VITE_API_URL` (por exemplo, `https://api.github.com`).
- Opcional: defina `VITE_GITHUB_TOKEN` para aumentar o limite de requisições.
- Inicie em desenvolvimento com `npm run dev`.
- Acesse em `http://localhost:5173`.

## 🔧 Detalhes técnicos

- Bootstrap 5: UI construída com classes Bootstrap e wrappers simples para componentes comuns.
- Axios: cliente configurado em `src/services/axios.ts`, com `baseURL`, headers e interceptors de erro.
- React Query: gerencia cache, estado de loading e erros de API.
- React Router: navegação entre as páginas do app.

## 🌐 Deploy

- Deploy ativo e validado em:

👉 [https://desbravador.arpdev.com.br/](https://desbravador.arpdev.com.br/)

## ✅ Observações

- O projeto usa apenas Bootstrap como biblioteca de estilo principal.
- Dependências foram reduzidas ao essencial para React, Bootstrap, Axios e React Query.
- O código foi estruturado para separar apresentação, lógica de dados e integração com API.

## 📦 Comandos úteis

```bash
npm install
npm run dev
npm run build
```
