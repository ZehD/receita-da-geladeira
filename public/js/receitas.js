// Lê os ingredientes que vieram da tela anterior (pela URL),
// pede as receitas para o servidor e mostra na tela.

// O formulário de ingredientes.html manda os dados pela URL, por exemplo:
// receitas.html?ingredientes=ovo,arroz&tipo=almoço
// Um campo novo do formulário é lido aqui do mesmo jeito: parametros.get('nomeDoCampo')
const parametros = new URLSearchParams(window.location.search);
const ingredientes = parametros.get('ingredientes');
const tipo = parametros.get('tipo') || 'qualquer';

let receitas = []; // guarda as receitas que a IA mandou

async function buscarReceitas() {
  // Se abriram a página sem ingredientes, volta para o formulário
  if (!ingredientes) {
    window.location.href = 'ingredientes.html';
    return;
  }

  document.getElementById('ingredientes-usados').textContent = ingredientes;
  salvarNoHistorico();

  try {
    // Pede as receitas para o nosso servidor (rota POST /api/receitas do server.js).
    // Para mandar um dado novo para o servidor, coloque ele dentro do JSON.stringify.
    const resposta = await fetch('/api/receitas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ingredientes: ingredientes, tipo: tipo })
    });
    const dados = await resposta.json();

    // Se o servidor devolveu erro, pula para o catch e mostra a mensagem dele
    if (!resposta.ok) {
      throw new Error(dados.erro);
    }

    receitas = dados.receitas;
    mostrarReceitas();
  } catch (erro) {
    // Mostra a caixa vermelha (alert-danger) com a mensagem de erro
    const caixaErro = document.getElementById('erro');
    caixaErro.textContent = erro.message;
    caixaErro.classList.remove('d-none');
  }

  // Esconde o "A IA está pensando..." (d-none é a classe do Bootstrap que esconde)
  document.getElementById('carregando').classList.add('d-none');
}

// Monta um card do Bootstrap para cada receita
function mostrarReceitas() {
  let html = '';

  receitas.forEach((receita, indice) => {
    // Transforma as listas (arrays) em itens <li>
    const listaIngredientes = receita.ingredientes.map(item => `<li>${item}</li>`).join('');
    const passos = receita.preparo.map(passo => `<li>${passo}</li>`).join('');
    const faltando = receita.faltando || [];

    // Aviso verde (tem tudo) ou vermelho (falta comprar algo)
    let avisoCompras = '<p class="text-success small mb-2">Você já tem tudo o que precisa!</p>';
    if (faltando.length > 0) {
      avisoCompras = `<p class="text-danger small mb-2">Falta comprar: ${faltando.join(', ')}</p>`;
    }

    // HTML do card.
    // - col-md-4: 3 cards por linha (a linha tem 12 colunas). col-md-6 = 2 por linha, col-md-3 = 4.
    // - badge bg-secondary / bg-warning: as etiquetas de tempo e dificuldade. Para mostrar uma
    //   informação nova da IA, copie um <span class="badge ..."> e use ${receita.nomeDoCampo}.
    // - btn-success: cor do botão (troque success por primary, danger, dark...).
    // - O botão "Mostrar/esconder modo de preparo" abre e fecha a lista usando o collapse do Bootstrap.
    //   A classe "show" na <ol> faz a lista já vir aberta. Para vir fechada, tire o "show"
    //   e troque aria-expanded="true" por "false" no botão.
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
            <button class="btn btn-outline-secondary btn-sm" data-bs-toggle="collapse" data-bs-target="#preparo-${indice}" aria-expanded="true">
              Mostrar/esconder modo de preparo
            </button>
            <ol id="preparo-${indice}" class="collapse show small mt-3">${passos}</ol>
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
  receita.id = Date.now(); // número único, usado depois em receita.html?id=...

  favoritas.push(receita);
  localStorage.setItem('favoritas', JSON.stringify(favoritas));

  // Muda o botão para mostrar que salvou
  botao.textContent = 'Salva!';
  botao.disabled = true;
}

// Guarda as últimas 10 buscas, para poder repetir depois
function salvarNoHistorico() {
  const historico = JSON.parse(localStorage.getItem('historico')) || [];
  // unshift coloca a busca nova no começo da lista
  historico.unshift({ ingredientes: ingredientes, tipo: tipo, data: new Date().toLocaleString('pt-BR') });
  // slice(0, 10) guarda só as 10 primeiras. Para guardar menos, troque o 10.
  localStorage.setItem('historico', JSON.stringify(historico.slice(0, 10)));
}

buscarReceitas(); // roda assim que a página abre
