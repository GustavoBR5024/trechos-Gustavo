const { criarPool } = require('../config/database');
class DatabaseSingleton {
  static instancia = null;
  constructor() {
    if (DatabaseSingleton.instancia) return DatabaseSingleton.instancia;
    this.pool = criarPool();
    DatabaseSingleton.instancia = this;
  }
  static obterInstancia() { return new DatabaseSingleton(); }
}
module.exports = DatabaseSingleton;
