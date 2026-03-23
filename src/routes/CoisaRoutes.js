const express = require('express');
const router = express.Router();

const coisaController = require('../controllers/CoisaController');

// GET /coisas - Listar tudo
router.get('/', coisaController.listarTodos);

// GET /coisas/tipo/:tipoc - Buscar por tipo
router.get('/tipo/:tipoc', coisaController.buscarCategoria);

// GET /coisa/:id - Buscar coisa específica por ID
router.get('/:id', coisaController.buscarId);

// POST /coisa - Criar nova
router.post('/', coisaController.criar);

// PUT /coisa/:id - Atualizar 
router.put('/:id', coisaController.atualizar);

// DELETE /coisas/:id - Deletar 
router.delete('/:id', coisaController.deletar);

//exportando
module.exports = router;
