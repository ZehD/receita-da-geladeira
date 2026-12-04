// Mostra as receitas que foram salvas na tela de receitas sugeridas.
// Elas ficam no localStorage do navegador, com o nome "favoritas".

// Lê a lista do localStorage. Se ainda não existir, devolve uma lista vazia.
function pegarFavoritas() {
  return JSON.parse(localStorage.getItem('favoritas')) || [];
}

function mostrarFavoritas() {
  const favoritas = pegarFavoritas();
  const lista = document.getElementById('lista-favoritas');

  // Nenhuma favorita: mostra o aviso "Você ainda não salvou nenhuma receita"
  if (favoritas.length === 0) {
    document.getElementById('sem-favoritas').classList.remove('d-none');
    lista.innerHTML = '';
    return;
  }

  // Monta um card para cada favorita.
  // - col-md-4: 3 cards por linha. col-md-6 = 2 por linha, col-md-3 = 4.
  // - btn-success e btn-outline-danger: cores dos botões (troque success/danger por outra cor).
  // - "Ver receita" abre receita.html com o id da receita na URL.
  let html = '';
  for (const receita of favoritas) {
    html += `
      <div class="col-md-4 mb-4">
        <div class="card h-100 shadow-sm">
          <div class="card-body">
            <h5 class="card-title">${receita.nome}</h5>
            <span class="badge bg-secondary">⏱ ${receita.tempo}</span>
            <span class="badge bg-warning text-dark">${receita.dificuldade}</span>
          </div>
          <div class="card-footer bg-white border-0 pb-3 d-flex gap-2">
            <a href="receita.html?id=${receita.id}" class="btn btn-success flex-fill">Ver receita</a>
            <button class="btn btn-outline-danger" onclick="removerFavorita(${receita.id})">Remover</button>
          </div>
        </div>
      </div>`;
  }

  lista.innerHTML = html;
}

// Remove uma favorita: filter fica com todas menos a do id clicado,
// salva a lista nova e desenha a tela de novo
function removerFavorita(id) {
  const favoritas = pegarFavoritas().filter(receita => receita.id !== id);
  localStorage.setItem('favoritas', JSON.stringify(favoritas));
  mostrarFavoritas();
}

mostrarFavoritas(); // roda assim que a página abre
