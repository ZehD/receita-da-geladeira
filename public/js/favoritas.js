// Mostra as receitas que foram salvas na tela de receitas sugeridas.
// Elas ficam no localStorage do navegador, com o nome "favoritas".

function pegarFavoritas() {
  return JSON.parse(localStorage.getItem('favoritas')) || [];
}

function mostrarFavoritas() {
  const favoritas = pegarFavoritas();
  const lista = document.getElementById('lista-favoritas');

  if (favoritas.length === 0) {
    document.getElementById('sem-favoritas').classList.remove('d-none');
    lista.innerHTML = '';
    return;
  }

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

function removerFavorita(id) {
  const favoritas = pegarFavoritas().filter(receita => receita.id !== id);
  localStorage.setItem('favoritas', JSON.stringify(favoritas));
  mostrarFavoritas();
}

mostrarFavoritas();
