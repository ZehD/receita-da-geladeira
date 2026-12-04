// Mostra as últimas buscas feitas (a tela de receitas guarda cada busca no localStorage).
// Em cada busca tem um botão para pedir as receitas de novo para a IA.
// A quantidade de buscas guardadas é definida em receitas.js (função salvarNoHistorico).

function mostrarHistorico() {
  const historico = JSON.parse(localStorage.getItem('historico')) || [];
  const lista = document.getElementById('lista-historico');

  // Sem buscas: mostra o aviso e esconde o botão "Limpar histórico"
  if (historico.length === 0) {
    document.getElementById('sem-historico').classList.remove('d-none');
    document.getElementById('botao-limpar').classList.add('d-none');
    lista.innerHTML = '';
    return;
  }

  let html = '';
  for (const busca of historico) {
    // Monta o link para repetir a busca. encodeURIComponent deixa vírgulas e acentos seguros na URL.
    const link = `receitas.html?ingredientes=${encodeURIComponent(busca.ingredientes)}&tipo=${encodeURIComponent(busca.tipo)}`;

    // Cada busca é um item da list-group do Bootstrap.
    // btn-success é a cor do botão "Buscar de novo".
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

// Chamada pelo botão "Limpar histórico" (onclick em historico.html)
function limparHistorico() {
  localStorage.removeItem('historico');
  mostrarHistorico();
}

mostrarHistorico(); // roda assim que a página abre
