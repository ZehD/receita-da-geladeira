// Mostra uma receita favorita completa.
// O id da receita vem pela URL, por exemplo: receita.html?id=1712345678

const parametros = new URLSearchParams(window.location.search);
const id = Number(parametros.get('id'));

const favoritas = JSON.parse(localStorage.getItem('favoritas')) || [];
const receita = favoritas.find(item => item.id === id);

if (receita) {
  document.title = `${receita.nome} | Receita da Geladeira`;
  document.getElementById('nome').textContent = receita.nome;
  document.getElementById('tempo').textContent = `⏱ ${receita.tempo}`;
  document.getElementById('dificuldade').textContent = receita.dificuldade;

  const faltando = receita.faltando || [];
  const aviso = document.getElementById('faltando');
  if (faltando.length > 0) {
    aviso.textContent = `Falta comprar: ${faltando.join(', ')}`;
    aviso.classList.add('text-danger');
  } else {
    aviso.textContent = 'Você já tem tudo o que precisa!';
    aviso.classList.add('text-success');
  }

  document.getElementById('ingredientes').innerHTML = receita.ingredientes.map(item => `<li>${item}</li>`).join('');
  document.getElementById('preparo').innerHTML = receita.preparo.map(passo => `<li class="mb-2">${passo}</li>`).join('');

  document.getElementById('receita').classList.remove('d-none');
} else {
  document.getElementById('nao-encontrada').classList.remove('d-none');
}
