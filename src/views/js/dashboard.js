import { listarOS, atualizarOS, exigirLogin, sair } from './services/api.js';
import { renderOsRow } from './components/osCard.js';
exigirLogin();
document.querySelector('#logout').addEventListener('click', sair);
const corpo = document.querySelector('#lista-os'), mensagem = document.querySelector('#mensagem');
let ordens = [];
async function carregar() {
  try {
    ordens = await listarOS();
    document.querySelector('#total-os').textContent = ordens.length;
    document.querySelector('#abertas').textContent = ordens.filter(x => x.status === 'ABERTA').length;
    document.querySelector('#andamento').textContent = ordens.filter(x => x.status === 'EM_ANDAMENTO').length;
    document.querySelector('#concluidas').textContent = ordens.filter(x => x.status === 'CONCLUIDA').length;
    renderizar();
  } catch (e) { mensagem.textContent = e.message; }
}
function renderizar() {
  const filtro = document.querySelector('#filtro').value;
  const itens = ordens.filter(x => !filtro || x.status === filtro);
  corpo.innerHTML = itens.length ? itens.map(renderOsRow).join('') : '<tr><td colspan="6">Nenhuma ordem encontrada.</td></tr>';
}
document.querySelector('#filtro').addEventListener('change', renderizar);
corpo.addEventListener('click', async e => {
  const botao = e.target.closest('.btn-status'); if (!botao) return;
  const atual = ordens.find(x => x.id === Number(botao.dataset.id));
  const proximo = { ABERTA: 'EM_ANDAMENTO', EM_ANDAMENTO: 'CONCLUIDA', CONCLUIDA: 'CONCLUIDA' }[atual.status];
  if (atual.status === 'CONCLUIDA') { mensagem.textContent = 'Esta OS já está concluída.'; return; }
  try { await atualizarOS(atual.id, { status: proximo, valorServico: atual.valorServico || 0 }); mensagem.textContent = 'Status atualizado.'; await carregar(); }
  catch (err) { mensagem.textContent = err.message; }
});
carregar();
