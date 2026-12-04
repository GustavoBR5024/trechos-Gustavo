const Usuario = require('./Usuario');
class Tecnico extends Usuario {
  constructor(dados, especialidade) { super({ ...dados, perfil: 'TECNICO' }); this.especialidade = especialidade; }
  obterPermissoes() { return ['VISUALIZAR_OS', 'FINALIZAR_OS']; }
}
module.exports = Tecnico;
