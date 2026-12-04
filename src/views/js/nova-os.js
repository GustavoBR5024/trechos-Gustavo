import { criarOS, exigirLogin, sair } from './services/api.js';
exigirLogin();
document.querySelector('#logout').addEventListener('click', sair);
const form = document.querySelector('#form-os'), mensagem = document.querySelector('#mensagem');
form.addEventListener('submit', async event => {
  event.preventDefault();
  try {
    const criada = await criarOS({
      clienteId: Number(form.clienteId.value), equipamentoId: Number(form.equipamentoId.value),
      descricaoDefeito: form.descricaoDefeito.value.trim(), valorServico: Number(form.valorServico.value || 0)
    });
    mensagem.textContent = `Ordem #${criada.id} cadastrada com sucesso.`;
    form.reset();
  } catch (e) { mensagem.textContent = e.message; }
});
