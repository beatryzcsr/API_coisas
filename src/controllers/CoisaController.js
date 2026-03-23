// Importar as funções do Model
const coisaModel = require('../models/CoisaModel');

//rota get 
async function listarTodos(req, res) {
  try {
    const coisas = await coisaModel.listarTodos();
    
    res.status(200).json(coisas);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao listar coisas', 
      erro: erro.message 
    });
  }
}

//rota get por id
async function buscarId(req, res) {
  try {
    const id = parseInt(req.params.id);
  
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    const coisa = await coisaModel.buscarId(id);
    
    if (coisa) {
      res.status(200).json(coisa);
    } else {
      res.status(404).json({ 
        mensagem: `coisa ${id} não encontrado` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar coisa',
      erro: erro.message 
    });
  }
}

//rota post
async function criar(req, res) {
  try {
    const { nomec, tipoc, valor, qtdc, dtcoisa } = req.body;
    
    // Validações ANTES de tentar inserir no banco
    if (!nomec || !tipoc || !valor || !qtdc || !dtcoisa) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }
    
    if (parseFloat(valor) <= 0) {
      return res.status(400).json({ 
        mensagem: 'O preço deve ser maior que zero' 
      });
    }
    
    if (parseInt(qtdc) < 0) {
      return res.status(400).json({ 
        mensagem: 'A quantidade não pode ser negativo' 
      });
    }
    
    const novaCoisa = await coisaModel.criar({ 
    nomec,
    tipoc,
    valor, 
    qtdc,
    dtcoisa
    });
    
    res.status(201).json(novaCoisa);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao criar coisa',
      erro: erro.message 
    });
  }
}

//rota put
async function atualizar(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { nomec, tipoc, valor, qtdc, dtcoisa } = req.body;
    
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    if (!nomec || !tipoc || !valor || !qtdc || !dtcoisa) {
      return res.status(400).json({ 
        mensagem: 'Todos os campos são obrigatórios' 
      });
    }
    
    const coisaAtualizada = await coisaModel.atualizar(id, { 
    nomec,
    tipoc,
    valor, 
    qtdc,
    dtcoisa
    });
    
    if (coisaAtualizada) {
      res.status(200).json(coisaAtualizada);
    } else {
      res.status(404).json({ 
        mensagem: `Coisa ${id} não encontrada` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao atualizar produto',
      erro: erro.message 
    });
  }
}

//delete
async function deletar(req, res) {
  try {
    const id = parseInt(req.params.id);
    
    if (isNaN(id)) {
      return res.status(400).json({ 
        mensagem: 'ID inválido' 
      });
    }
    
    const deletado = await coisaModel.deletar(id);
    
    if (deletado) {
      res.status(200).json({ 
        mensagem: `Coisa ${id} removida com sucesso` 
      });
    } else {
      res.status(404).json({ 
        mensagem: `Coisa ${id} não encontrada` 
      });
    }
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao deletar coisa',
      erro: erro.message 
    });
  }
}

//get por categoria
async function buscarCategoria(req, res) {
  try {
    const { tipoc } = req.params;
    
    const coisas = await coisaModel.buscarCategoria(tipoc);
    
    res.status(200).json(coisas);
  } catch (erro) {
    res.status(500).json({ 
      mensagem: 'Erro ao buscar coisas por tipo',
      erro: erro.message 
    });
  }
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
