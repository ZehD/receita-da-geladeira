// Testes simples do servidor. Para rodar: npm test

const test = require('node:test');
const assert = require('node:assert');

// Liga o servidor em uma porta só para os testes
process.env.PORT = 3999;
require('../server.js');

test('a página inicial abre', async () => {
  const resposta = await fetch('http://localhost:3999/index.html');
  assert.strictEqual(resposta.status, 200);
});

test('busca sem ingredientes devolve erro 400', async () => {
  const resposta = await fetch('http://localhost:3999/api/receitas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({})
  });
  const dados = await resposta.json();

  assert.strictEqual(resposta.status, 400);
  assert.strictEqual(dados.erro, 'Informe pelo menos um ingrediente.');
});
