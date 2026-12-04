// Servidor do Receita da Geladeira.
// Ele entrega as páginas da pasta "public" e conversa com a IA pelo OpenRouter.
// A chave da IA fica só aqui no servidor (arquivo .env), nunca no navegador.
// Depois de mudar este arquivo, pare o servidor (Ctrl+C) e rode "npm start" de novo.

require('dotenv').config(); // lê o arquivo .env e coloca a chave em process.env
const express = require('express');

const app = express();
const PORTA = process.env.PORT || 3000;

// Modelo de IA usado. Para trocar, coloque outro nome da lista em openrouter.ai/models
// (exemplo: 'openai/gpt-4o-mini'). O nome precisa estar exato.
const MODELO = 'anthropic/claude-haiku-5.5';

if (!process.env.OPENROUTER_API_KEY) {
  console.log('Atenção: crie o arquivo .env com a sua OPENROUTER_API_KEY (veja o .env.example)');
}

app.use(express.json()); // permite ler o JSON que o navegador manda no corpo do pedido
app.use(express.static('public')); // entrega os arquivos da pasta public (html, css, js)

// Na Vercel o express.static não serve a página inicial, então mandamos para o index.html
app.get('/', (req, res) => {
  res.redirect('/index.html');
});

// Recebe os ingredientes e devolve 3 receitas sugeridas pela IA
// Quem chama esta rota é o fetch do arquivo public/js/receitas.js
app.post('/api/receitas', async (req, res) => {
  // Dados que vieram do navegador. Um campo novo do formulário chega aqui como req.body.nomeDoCampo
  const ingredientes = req.body.ingredientes;
  const tipo = req.body.tipo || 'qualquer'; // se não vier nada, usa 'qualquer'

  // Validação: sem ingredientes, devolve erro 400 (pedido inválido) e nem chama a IA.
  // A mensagem de "erro" aparece na caixa vermelha da tela de receitas.
  if (!ingredientes) {
    return res.status(400).json({ erro: 'Informe pelo menos um ingrediente.' });
  }

  // Texto que vai para a IA (o "prompt").
  // - Para mudar a quantidade de receitas, troque o "3" de "Sugira 3 receitas".
  // - Para a IA devolver uma informação nova (ex.: calorias), coloque o campo no formato
  //   abaixo, por exemplo "calorias": "350 kcal", e mostre no card em receitas.js.
  // - Para dar uma regra a mais, escreva uma linha nova no fim, antes da crase final.
  const pedido = `Tenho em casa: ${ingredientes}.
Tipo de refeição: ${tipo}.
Sugira 3 receitas simples usando principalmente esses ingredientes.
Responda neste formato:
{"receitas": [{"nome": "", "tempo": "", "dificuldade": "Fácil, Média ou Difícil", "ingredientes": [""], "faltando": [""], "preparo": [""]}]}
Em "faltando" coloque só o que eu precisaria comprar (sal, óleo e água não contam).`;

  try {
    // Chamada à API do OpenRouter (a primeira API do projeto)
    const resposta = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`, // a chave vai no cabeçalho
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: MODELO,
        messages: [
          // "system" diz quem a IA é e como ela deve responder.
          // Para mudar o estilo, troque "chef brasileiro" (ex.: "chef vegetariano brasileiro").
          { role: 'system', content: 'Você é um chef brasileiro que ajuda as pessoas a aproveitar o que têm na geladeira. Responda somente com JSON válido, sem nenhum texto antes ou depois.' },
          // "user" é o pedido montado lá em cima
          { role: 'user', content: pedido }
        ]
      })
    });

    const dados = await resposta.json();

    // Se o OpenRouter deu erro (chave errada, modelo que não existe...), avisa a tela
    if (!resposta.ok) {
      console.log('Erro do OpenRouter:', dados);
      return res.status(500).json({ erro: 'A IA não respondeu. Tente de novo em instantes.' });
    }

    // A IA responde em texto. Às vezes ela coloca o JSON dentro de ```json ... ```, então limpamos antes.
    let texto = dados.choices[0].message.content;
    texto = texto.replace(/```json/g, '').replace(/```/g, '').trim();

    // Transforma o texto em objeto e manda para o navegador: { receitas: [...] }
    const resultado = JSON.parse(texto);
    res.json(resultado);
  } catch (erro) {
    console.log('Erro ao gerar receitas:', erro);
    res.status(500).json({ erro: 'Não consegui gerar as receitas agora. Tente de novo.' });
  }
});

// Liga o servidor (no computador: http://localhost:3000)
app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
