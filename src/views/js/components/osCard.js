export function renderOsRow(os) {
  const status = String(os.status || '').toLowerCase();
  return `<tr>
    <td>#${os.id}</td><td>${escapar(os.cliente || `Cliente ${os.clienteId}`)}</td>
    <td>${escapar(os.equipamento || `Equipamento ${os.equipamentoId}`)}</td>
    <td><span class="badge badge-${status}">${escapar(os.status)}</span></td>
    <td>${escapar(os.descricaoDefeito)}</td>
    <td><button class="btn-status" data-id="${os.id}" data-status="${status}">Avançar status</button></td>
  </tr>`;
}
function escapar(valor) { return String(valor ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
