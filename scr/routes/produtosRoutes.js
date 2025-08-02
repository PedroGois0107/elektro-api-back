const express = require('express');
const router = express.Router();
const upload = require('../middlewares/uploadMiddleware');
const produtoController = require('../controllers/produtoController');

// Rota para criar produto com upload da imagem (campo do form: "imagem")
router.post('/', upload.single('imagem'), produtoController.createProduto);

module.exports = router;
