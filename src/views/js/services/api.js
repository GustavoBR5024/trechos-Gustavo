const API_BASE = 'http://localhost:3000/api';
export async function requisicao(caminho, opcoes = {}) {
  const token = localStorage.getItem('techos_token');
  const headers = { 'Content-Type': 'application/json', ...(opcoes.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  const resposta = await fetch(`${API_BASE}${caminho}`, { ...opcoes, headers });
  if (resposta.status === 204) return null;
  const corpo = await resposta.json();
  if (!resposta.ok) throw new Error(corpo.mensagem || 'Falha na comunicação com a API.');
  return corpo.dados;
}
export const listarOS = () => requisicao('/os');
export const criarOS = dados => requisicao('/os', { method: 'POST', body: JSON.stringify(dados) });
export const atualizarOS = (id, dados) => requisicao(`/os/${id}`, { method: 'PUT', body: JSON.stringify(dados) });
export const excluirOS = id => requisicao(`/os/${id}`, { method: 'DELETE' });
export function exigirLogin() {
  if (!localStorage.getItem('techos_token')) location.href = 'login.html';
}
export function sair() { localStorage.removeItem('techos_token'); localStorage.removeItem('techos_usuario'); location.href = 'login.html'; }

export const listarClientes = () => requisicao('/clientes');
export const criarCliente = dados => requisicao('/clientes', { method: 'POST', body: JSON.stringify(dados) });
export const listarEquipamentos = () => requisicao('/equipamentos');
export const criarEquipamento = dados => requisicao('/equipamentos', { method: 'POST', body: JSON.stringify(dados) });
