class Usuario {
  #senhaHash;
  constructor({ id = null, nome, email, senhaHash, perfil = 'TECNICO' }) {
    if (!nome || !String(nome).trim()) throw new Error('Nome do usuário é obrigatório.');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('E-mail inválido.');
    if (!senhaHash) throw new Error('Hash da senha é obrigatório.');
    if (!['ATENDENTE', 'TECNICO', 'ADMIN'].includes(perfil)) throw new Error('Perfil inválido.');
    this.id = id; this.nome = String(nome).trim(); this.email = email.toLowerCase();
    this.#senhaHash = senhaHash; this.perfil = perfil;
  }
  getSenhaHash() { return this.#senhaHash; }
}
module.exports = Usuario;
