// Servidor do Receita da Geladeira.
// Ele entrega as páginas da pasta "public" e conversa com a IA pelo OpenRouter.
// A chave da IA fica só aqui no servidor (arquivo .env), nunca no navegador.

require('dotenv').config();
const express = require('express');

const app = express();
const PORTA = process.env.PORT || 3000;
const MODELO = 'anthropic/claude-haiku-5.5';

if (!process.env.OPENROUTER_API_KEY) {
  console.log('Atenção: crie o arquivo .env com a sua OPENROUTER_API_KEY (veja o .env.example)');
}

app.use(express.json());
app.use(express.static('public'));

// Na Vercel o express.static não serve a página inicial, então mandamos para o index.html
app.get('/', (req, res) => {
  res.redirect('/index.html');
});

// Recebe os ingredientes e devolve 3 receitas sugeridas pela IA
app.post('/api/receitas', async (req, res) => {
  const ingredientes = req.body.ingredientes;
  const tipo = req.body.tipo || 'qualquer';

  if (!ingredientes) {
    return res.status(400).json({ erro: 'Informe pelo menos um ingrediente.' });
  }

  const pedido = `Tenho em casa: ${ingredientes}.
Tipo de refeição: ${tipo}.
Sugira 3 receitas simples usando principalmente esses ingredientes.
Responda neste formato:
{"receitas": [{"nome": "", "tempo": "", "dificuldade": "Fácil, Média ou Difícil", "ingredientes": [""], "faltando": [""], "preparo": [""]}]}
Em "faltando" coloque só o que eu precisaria comprar (sal, óleo e água não contam).`;

  try {
    const resposta = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: MODELO,
        messages: [
          { role: 'system', content: 'Você é um chef brasileiro que ajuda as pessoas a aproveitar o que têm na geladeira. Responda somente com JSON válido, sem nenhum texto antes ou depois.' },
          { role: 'user', content: pedido }
        ]
      })
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      console.log('Erro do OpenRouter:', dados);
      return res.status(500).json({ erro: 'A IA não respondeu. Tente de novo em instantes.' });
    }

    // A IA responde em texto. Às vezes ela coloca o JSON dentro de ```json ... ```, então limpamos antes.
    let texto = dados.choices[0].message.content;
    texto = texto.replace(/```json/g, '').replace(/```/g, '').trim();

    const resultado = JSON.parse(texto);
    res.json(resultado);
  } catch (erro) {
    console.log('Erro ao gerar receitas:', erro);
    res.status(500).json({ erro: 'Não consegui gerar as receitas agora. Tente de novo.' });
  }
});

app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
