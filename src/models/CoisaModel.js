// Importar a conexão com o banco de dados
const db = require('../config/database');

//listar tudo
function listarTodos() {

  return new Promise((resolve, reject) => {

    const sql = 'SELECT * FROM coisa';
    
    db.all(sql, [], (erro, linhas) => {
      if (erro) {
        reject(erro); 
      } else {
        resolve(linhas); 
      }
    });
  });
}


//buscar por ID 
function buscarId(id) {
  return new Promise((resolve, reject) => {

    const sql = 'SELECT * FROM coisa WHERE id = ?';
    
    db.get(sql, [id], (erro, linha) => {
      if (erro) {
        reject(erro);
      } else {
        resolve(linha); 
      }
    });
  });
}

//post
function criar(dados) {
  return new Promise((resolve, reject) => {

    const { nomec,tipoc, valor, qtdc, dtcoisa } = dados;
    
  
    const sql = `
      INSERT INTO COISA ( nomec,tipoc, valor, qtdc, dtcoisa)
      VALUES (?,?, ?, ?, ?)
    `;
    
    db.run(sql, [ nomec,tipoc, valor, qtdc, dtcoisa], function(erro) {
      if (erro) {
        reject(erro);
      } else {
        resolve({
        id: this.lastID,
        nomec,
        tipoc,
        valor,
        qtdc,
        dtcoisa
        });
      }
    });
  });
}

//PUT
function atualizar(id, dados) {
  return new Promise((resolve, reject) => {
    const {  nomec, tipoc, valor, qtdc, dtcoisa } = dados;
    
    const sql = `
      UPDATE coisa
      SET nomec = ?, tipoc = ?, valor = ?, qtdc = ?, dtcoisa = ?
      WHERE id = ?
    `;
    
    db.run(sql, [ nomec, tipoc, valor, qtdc, dtcoisa, id], function(erro) {
      if (erro) {
        reject(erro);
      } else if (this.changes === 0) {
        resolve(null);
      } else {
        resolve({ id, nomec,  tipoc, valor, qtdc, dtcoisa});
      }
    });
  });
}

//delete
function deletar(id) {
  return new Promise((resolve, reject) => {
    const sql = 'DELETE FROM coisa WHERE id = ?';
    
    db.run(sql, [id], function(erro) {
      if (erro) {
        reject(erro);
      } else {
        resolve(this.changes > 0);
      }
    });
  });
}

//buscar por categoria
function buscarCategoria(tipoc) {
  return new Promise((resolve, reject) => {
    const sql = 'SELECT * FROM coisa WHERE tipoc LIKE ?';
    
    db.all(sql, [`%${tipoc}%`], (erro, linhas) => {
      if (erro) {
        reject(erro);
      } else {
        resolve(linhas);
      }
    });
  });
}

//exportando
module.exports = {
  listarTodos,
  buscarId,
  criar,
  atualizar,
  deletar,
  buscarCategoria
};
