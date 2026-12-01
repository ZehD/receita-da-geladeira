// Mostra as últimas buscas feitas (a tela de receitas guarda cada busca no localStorage).
// Em cada busca tem um botão para pedir as receitas de novo para a IA.

function mostrarHistorico() {
  const historico = JSON.parse(localStorage.getItem('historico')) || [];
  const lista = document.getElementById('lista-historico');

  if (historico.length === 0) {
    document.getElementById('sem-historico').classList.remove('d-none');
    document.getElementById('botao-limpar').classList.add('d-none');
    lista.innerHTML = '';
    return;
  }

  let html = '';
  for (const busca of historico) {
    const link = `receitas.html?ingredientes=${encodeURIComponent(busca.ingredientes)}&tipo=${encodeURIComponent(busca.tipo)}`;

    html += `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        <div>
          <div class="fw-semibold">${busca.ingredientes}</div>
          <small class="text-muted">${busca.data} · ${busca.tipo}</small>
        </div>
        <a href="${link}" class="btn btn-success btn-sm ms-3">Buscar de novo</a>
      </li>`;
  }

  lista.innerHTML = html;
}

function limparHistorico() {
  localStorage.removeItem('historico');
  mostrarHistorico();
}

mostrarHistorico();
