// src/routes/categoriaRoutes.js
const express = require('express');
const router = express.Router();
const { body } = require('express-validator'); // Para validação de entrada
const categoriaController = require('../controllers/categoriaController');
const auth = require('../middlewares/authMiddleware'); // <--- Importa seu middleware de autenticação

// Validações comuns para categoria
const categoriaValidation = [
    body('nome', 'O nome da categoria é obrigatório e deve ter pelo menos 3 caracteres.')
        .notEmpty()
        .isLength({ min: 3 })
];

// @desc    Criar uma nova categoria
// @access  Private (requer autenticação)
router.post('/', auth, categoriaValidation, categoriaController.criarCategoria);

// @desc    Listar todas as categorias
// @access  Public
router.get('/', categoriaController.listarCategorias);

// @desc    Obter uma categoria por ID
// @access  Public
router.get('/:id', categoriaController.obterCategoriaPorId);

// @desc    Atualizar uma categoria
// @access  Private (requer autenticação)
router.put('/:id', auth, categoriaValidation, categoriaController.atualizarCategoria);

// @desc    Deletar uma categoria
// @access  Private (requer autenticação)
router.delete('/:id', auth, categoriaController.deletarCategoria);

module.exports = router;