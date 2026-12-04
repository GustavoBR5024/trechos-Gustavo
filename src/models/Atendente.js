const Usuario = require('./Usuario');
class Atendente extends Usuario {
  constructor(dados, setor = 'Atendimento') { super({ ...dados, perfil: 'ATENDENTE' }); this.setor = setor; }
  obterPermissoes() { return ['VISUALIZAR_OS', 'CRIAR_OS', 'EDITAR_CLIENTES']; }
}
module.exports = Atendente;
