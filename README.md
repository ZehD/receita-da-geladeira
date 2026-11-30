# Receita da Geladeira 🥕

Projeto da Avaliação 3. Você informa os ingredientes que tem em casa e uma IA sugere 3 receitas, com o modo de preparo e o que falta comprar.

**Site no ar:** https://receita-da-geladeira.vercel.app

A cada push na branch `main`, a Vercel publica o site de novo automaticamente. Cada pull request ganha um link de prévia.

## Tecnologias

- HTML, CSS e JavaScript
- Bootstrap 5 (pelo CDN)
- Node.js com Express
- IA pelo [OpenRouter](https://openrouter.ai)

## Como rodar

1. Instale o [Node.js](https://nodejs.org) (versão 18 ou mais nova).
2. Instale as dependências:
   ```
   npm install
   ```
3. Copie o arquivo `.env.example` para `.env` e coloque a sua chave do OpenRouter.
4. Inicie o servidor:
   ```
   npm start
   ```
5. Abra http://localhost:3000 no navegador.

## Como funciona a IA

A tela de ingredientes manda os dados para `receitas.html`. Essa tela chama a rota `POST /api/receitas` do nosso servidor (`server.js`), que monta o pedido e envia para o OpenRouter. A IA responde em JSON e o servidor devolve as receitas para a página mostrar.

A chave da IA fica só no servidor, no arquivo `.env`, que não vai para o GitHub.

## Estrutura

```
server.js          servidor Express e chamada da IA
public/
  index.html       tela inicial
  ingredientes.html  formulário com os ingredientes
  receitas.html    receitas sugeridas pela IA
  css/estilo.css
  js/menu.js       menu usado em todas as páginas
  js/receitas.js
```
