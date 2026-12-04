// Menu de navegação usado em todas as páginas.
// Para colocar uma página nova no menu, basta adicionar uma linha nesta lista.
// "nome" é o texto que aparece no menu e "link" é o arquivo da página.
const paginas = [
  { nome: 'Início', link: 'index.html' },
  { nome: 'Nova busca', link: 'ingredientes.html' },
  { nome: 'Favoritas', link: 'favoritas.html' },
  { nome: 'Histórico', link: 'historico.html' },
  { nome: 'Sobre', link: 'sobre.html' },
];

function montarMenu() {
  // Descobre qual página está aberta para destacar ela no menu (classe "active")
  const paginaAtual = window.location.pathname.split('/').pop() || 'index.html';
  let itens = '';

  for (const pagina of paginas) {
    const ativo = pagina.link === paginaAtual ? 'active' : '';
    itens += `<li class="nav-item"><a class="nav-link ${ativo}" href="${pagina.link}">${pagina.nome}</a></li>`;
  }

  // Navbar do Bootstrap, colocada dentro do <div id="menu"> de cada página.
  // - bg-success: cor do menu (troque por bg-dark, bg-primary, bg-danger...).
  // - navbar-dark: letras claras. Com um fundo claro (bg-light), use navbar-light.
  // - navbar-expand-md: em telas pequenas o menu vira o botão de três linhas.
  // - O texto "🥕 Receita da Geladeira" é o nome do site no canto esquerdo.
  document.getElementById('menu').innerHTML = `
    <nav class="navbar navbar-expand-md navbar-dark bg-success">
      <div class="container">
        <a class="navbar-brand fw-bold" href="index.html">🥕 Receita da Geladeira</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#itens-menu">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="itens-menu">
          <ul class="navbar-nav ms-auto">${itens}</ul>
        </div>
      </div>
    </nav>`;
}

montarMenu();
