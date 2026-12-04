// Mostra uma receita favorita completa.
// O id da receita vem pela URL, por exemplo: receita.html?id=1712345678

const parametros = new URLSearchParams(window.location.search);
const id = Number(parametros.get('id')); // a URL traz texto, Number transforma em número

// Procura nas favoritas a receita com esse id
const favoritas = JSON.parse(localStorage.getItem('favoritas')) || [];
const receita = favoritas.find(item => item.id === id);

if (receita) {
  // Preenche cada parte da página (os ids estão em receita.html)
  document.title = `${receita.nome} | Receita da Geladeira`;
  document.getElementById('nome').textContent = receita.nome;
  document.getElementById('tempo').textContent = `⏱ ${receita.tempo}`;
  document.getElementById('dificuldade').textContent = receita.dificuldade;

  // Aviso do que falta comprar: vermelho (text-danger) ou verde (text-success)
  const faltando = receita.faltando || [];
  const aviso = document.getElementById('faltando');
  if (faltando.length > 0) {
    aviso.textContent = `Falta comprar: ${faltando.join(', ')}`;
    aviso.classList.add('text-danger');
  } else {
    aviso.textContent = 'Você já tem tudo o que precisa!';
    aviso.classList.add('text-success');
  }

  // Listas de ingredientes e de passos do preparo
  document.getElementById('ingredientes').innerHTML = receita.ingredientes.map(item => `<li>${item}</li>`).join('');
  document.getElementById('preparo').innerHTML = receita.preparo.map(passo => `<li class="mb-2">${passo}</li>`).join('');

  // Mostra o card da receita (ele começa escondido com d-none)
  document.getElementById('receita').classList.remove('d-none');
} else {
  // Não achou a receita: mostra o aviso amarelo
  document.getElementById('nao-encontrada').classList.remove('d-none');
}
