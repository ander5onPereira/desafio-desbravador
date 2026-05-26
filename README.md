<h1 align="center">
  Desafio Front-End da Desbravador Software
</h1>

<br>

## ✨ Tecnologias

Esse projeto foi desenvolvido com as seguintes tecnologias:

- [React JS](https://pt-br.reactjs.org/)
- [Typescript](https://www.typescriptlang.org/)
- [ViteJS](https://vitejs.dev/)
- [Tailwindcss](https://tailwindcss.com/)
- [Shadcn](https://ui.shadcn.com/)

## 💻 Projeto

Aplicação foi desenvolvida como teste prático para o cargo de Front-End da Desbravador Software | no mes de maio de 2026.

## 📚 Descrição

Implementar uma aplicação client-side, que consulte a API do GitHub e mostre os repositórios mais populares de um determinado usuário. Esta aplicação deve funcionar nos navegadores mais recentes do mercado.

## 📋 Requisitos

1. Preferencialmente não utilizar frameworks Vue, Angular, etc.
   1.1. Utilizar React não será eliminatório
2. É obrigatório o uso de rotas.
3. Pode usar jquery ou Fetch API, porém axios é mais legal.
4. O layout deve ser responsivo, seguindo os padrões Bootstrap.

## 📋 Requisitos de negócio

1. Eu, como usuário, desejo buscar por um usuário do GitHub;
2. Eu, como usuário, desejo ver os detalhes do usuário buscado (número de seguidores, número de seguidos, imagem do avatar, e-mail e bio);
3. Eu, como usuário, desejo ver a listagem dos repositórios desse usuário que foi buscado, ordenados pelo número decrescente de estrelas;
4. Eu, como usuário, desejo poder alterar a ordem da listagem de repositórios;
5. Eu, como usuário, desejo ver uma página com os detalhes de um repositório (nome, descrição, ,número de estrelas, linguagem e um link externo para a página do repositório no GitHub), que pode ser clicado na listagem dos repositórios;

## 📋 Critérios de Avaliação

1. Organização do projeto: Avalia a estrutura do projeto, documentação e uso de controle de versão;
2. Inovação tecnológica: Avalia o uso de tecnologias mais recentes, como novas características ES6 da linguagem;
3. Coerência: Avalia se os requisitos foram atendidos;
4. Boas práticas: Avalia se o projeto segue boas práticas de desenvolvimento, incluindo segurança e otimização;

## 🚀 Como executar

- Clone o repositório
- Instale as dependências com `npm install`
- Inclua o arquivo `.env` com as variáveis de ambiente necessárias seguindo o modelo `.env.exemple`
- Inicie o projeto em modo desenvolvedor com `npm run dev`
- Acesse a aplicação em `http://localhost:5173` porta default do ViteJS

## 🔧 Descição do projeto

- ViteJS: A escolha pelo vite vem pelos seguinte ponto por se tratar de um projeto pequendo com base de valiar as habilidade Front End ReactJs, o vite traz uma maior velocidade no starde do projeto, tendo configurações simplificadas, uma recaregamento rapido, tamanho do pacotes otimizados e suporte ao ES6.

- Tailwindcss: Outra ferramenta que traz maior agilidade no desenvolvimento, de facil configuração e totalmente compativel com o viteJs com React.Js, mesmo não solicitado nos requisitos o taiwindcss já traz com ele a facilidade de trabalhar com responsividade e tem facil personalização.

- Shadcn: O Shadcn foi utilizado como biblioteca de componentes de facil utilização e com alta personalização e totalmente compativel com o react.

- Axios: escolhido por se tratar de uma biblioteca de integração com a API, ele traz varias funcionalidades que contribuem para uma aplicação tratamento de erros, configuração de cabeçalho, tratamento de erros e muito mais, com isso o axios traz facilidade ao desenvolvimento.

## Ambiente de preview

- A aplicação teve seu deploy em uma VPS configurada com portainer, utilizando de gerenciamento de rota via cloadflare, para visualizar a aplicação acesse:

👉 [Desafio Desbravador](https://desbravador.arpdev.com.br/) - https://desbravador.arpdev.com.br/
