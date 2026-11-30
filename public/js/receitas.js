// Lê os ingredientes que vieram da tela anterior (pela URL),
// pede as receitas para o servidor e mostra na tela.

const parametros = new URLSearchParams(window.location.search);
const ingredientes = parametros.get('ingredientes');
const tipo = parametros.get('tipo') || 'qualquer';

let receitas = []; // guarda as receitas que a IA mandou

async function buscarReceitas() {
  if (!ingredientes) {
    window.location.href = 'ingredientes.html';
    return;
  }

  document.getElementById('ingredientes-usados').textContent = ingredientes;
  salvarNoHistorico();

  try {
    const resposta = await fetch('/api/receitas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ingredientes: ingredientes, tipo: tipo })
    });
    const dados = await resposta.json();

    if (!resposta.ok) {
      throw new Error(dados.erro);
    }

    receitas = dados.receitas;
    mostrarReceitas();
  } catch (erro) {
    const caixaErro = document.getElementById('erro');
    caixaErro.textContent = erro.message;
    caixaErro.classList.remove('d-none');
  }

  document.getElementById('carregando').classList.add('d-none');
}

function mostrarReceitas() {
  let html = '';

  receitas.forEach((receita, indice) => {
    const listaIngredientes = receita.ingredientes.map(item => `<li>${item}</li>`).join('');
    const passos = receita.preparo.map(passo => `<li>${passo}</li>`).join('');
    const faltando = receita.faltando || [];

    let avisoCompras = '<p class="text-success small mb-2">Você já tem tudo o que precisa!</p>';
    if (faltando.length > 0) {
      avisoCompras = `<p class="text-danger small mb-2">Falta comprar: ${faltando.join(', ')}</p>`;
    }

    html += `
      <div class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <h5 class="card-title">${receita.nome}</h5>
            <p class="mb-2">
              <span class="badge bg-secondary">⏱ ${receita.tempo}</span>
              <span class="badge bg-warning text-dark">${receita.dificuldade}</span>
            </p>
            ${avisoCompras}
            <h6>Ingredientes</h6>
            <ul class="small">${listaIngredientes}</ul>
            <button class="btn btn-outline-secondary btn-sm" data-bs-toggle="collapse" data-bs-target="#preparo-${indice}">
              Ver modo de preparo
            </button>
            <ol id="preparo-${indice}" class="collapse small mt-3">${passos}</ol>
          </div>
          <div class="card-footer bg-white border-0 pb-3">
            <button class="btn btn-success w-100" onclick="salvarFavorita(${indice}, this)">Salvar nas favoritas</button>
          </div>
        </div>
      </div>`;
  });

  document.getElementById('lista-receitas').innerHTML = html;
}

// As favoritas ficam guardadas no próprio navegador (localStorage)
function salvarFavorita(indice, botao) {
  const favoritas = JSON.parse(localStorage.getItem('favoritas')) || [];
  const receita = receitas[indice];
  receita.id = Date.now();

  favoritas.push(receita);
  localStorage.setItem('favoritas', JSON.stringify(favoritas));

  botao.textContent = 'Salva!';
  botao.disabled = true;
}

// Guarda as últimas 10 buscas, para poder repetir depois
function salvarNoHistorico() {
  const historico = JSON.parse(localStorage.getItem('historico')) || [];
  historico.unshift({ ingredientes: ingredientes, tipo: tipo, data: new Date().toLocaleString('pt-BR') });
  localStorage.setItem('historico', JSON.stringify(historico.slice(0, 10)));
}

buscarReceitas();
