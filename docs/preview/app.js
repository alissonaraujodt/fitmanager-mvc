const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('#menu-principal');
const feedback = document.querySelector('#feedback');
const busca = document.querySelector('#busca-aluno');
const lista = document.querySelector('#lista-alunos');
const form = document.querySelector('#form-aluno');
const inputNome = document.querySelector('#nome');
const inputPlano = document.querySelector('#plano');
const erroNome = document.querySelector('#erro-nome');

function mostrarFeedback(mensagem, tipo = 'ok') {
  feedback.textContent = mensagem;
  feedback.classList.toggle('error', tipo === 'error');
  feedback.hidden = false;
}

menuBtn?.addEventListener('click', () => {
  const aberto = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!aberto));
  nav.classList.toggle('open', !aberto);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.focus();
  }
});

busca?.addEventListener('input', () => {
  const termo = busca.value.trim().toLowerCase();
  lista.querySelectorAll('tr').forEach((row) => {
    const nome = (row.dataset.nome || '').toLowerCase();
    row.style.display = nome.includes(termo) ? '' : 'none';
  });
});

lista?.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  if (btn.dataset.excluir) {
    const nome = btn.dataset.excluir;
    if (confirm(`Deseja realmente excluir o aluno "${nome}"?`)) {
      btn.closest('tr')?.remove();
      mostrarFeedback(`Aluno "${nome}" removido no preview.`);
    }
  } else if (btn.dataset.editar) {
    inputNome.value = btn.dataset.editar;
    inputNome.focus();
    mostrarFeedback(`Editando "${btn.dataset.editar}".`);
  }
});

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = inputNome.value.trim();
  const plano = inputPlano.value;

  if (nome.length < 3) {
    inputNome.setAttribute('aria-invalid', 'true');
    erroNome.textContent = 'Informe pelo menos 3 caracteres.';
    mostrarFeedback('Corrija os campos destacados antes de salvar.', 'error');
    inputNome.focus();
    return;
  }

  inputNome.removeAttribute('aria-invalid');
  erroNome.textContent = '';

  if (!plano) {
    inputPlano.setAttribute('aria-invalid', 'true');
    mostrarFeedback('Selecione um plano para o aluno.', 'error');
    inputPlano.focus();
    return;
  }

  inputPlano.removeAttribute('aria-invalid');
  mostrarFeedback(`Aluno "${nome}" (${plano}) salvo no preview.`);
  form.reset();
});
