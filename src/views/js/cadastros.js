import { exigirLogin, sair, listarClientes, criarCliente, listarEquipamentos, criarEquipamento } from './services/api.js';
exigirLogin();
document.querySelector('#logout').addEventListener('click', sair);
const formCliente = document.querySelector('#form-cliente');
const formEquipamento = document.querySelector('#form-equipamento');
const lista = document.querySelector('#lista-cadastros');
const mensagem = document.querySelector('#mensagem');
const telefone = document.querySelector('#telefone-cliente');
if (window.IMask) window.IMask(telefone, { mask: '(00) 00000-0000' });
function avisar(texto) {
  mensagem.textContent = texto;
  if (window.Swal) window.Swal.fire({ icon: 'success', title: 'TechOS', text: texto, confirmButtonColor: '#073b70' });
}
async function carregar() {
  try {
    const [clientes, equipamentos] = await Promise.all([listarClientes(), listarEquipamentos()]);
    const linhas = [
      ...clientes.map(c => `<tr><td>${c.id}</td><td>Cliente</td><td>${esc(c.nome)}</td><td>${esc(c.telefone)}</td></tr>`),
      ...equipamentos.map(e => `<tr><td>${e.id}</td><td>Equipamento</td><td>${esc(e.modelo)}</td><td>Cliente #${e.clienteId}</td></tr>`)
    ];
    lista.innerHTML = linhas.join('') || '<tr><td colspan="4">Nenhum cadastro encontrado.</td></tr>';
  } catch (e) { mensagem.textContent = e.message; }
}
function esc(v) { return String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
formCliente.addEventListener('submit', async e => {
  e.preventDefault();
  try { await criarCliente({ nome: document.querySelector('#nome-cliente').value.trim(), telefone: telefone.value.trim() }); formCliente.reset(); avisar('Cliente cadastrado com sucesso.'); await carregar(); }
  catch (err) { mensagem.textContent = err.message; }
});
formEquipamento.addEventListener('submit', async e => {
  e.preventDefault();
  try { await criarEquipamento({ clienteId: Number(document.querySelector('#cliente-equipamento').value), modelo: document.querySelector('#modelo-equipamento').value.trim(), numeroSerie: document.querySelector('#serie-equipamento').value.trim() || null }); formEquipamento.reset(); avisar('Equipamento cadastrado com sucesso.'); await carregar(); }
  catch (err) { mensagem.textContent = err.message; }
});
carregar();
