const Categoria = require('../models/categoria'); 
const { validationResult } = require('express-validator'); 


exports.criarCategoria = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ erros: errors.array() });
    }

    try {
        const { nome } = req.body;

        // Verifica se a categoria já existe
        let categoria = await Categoria.findOne({ nome });
        if (categoria) {
            return res.status(400).json({ msg: 'Categoria já existe.' });
        }

        // Cria uma nova categoria
        categoria = new Categoria({
            nome
        });

        await categoria.save();
        res.status(201).json({ msg: 'Categoria criada com sucesso.', categoria });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor.');
    }
};


exports.listarCategorias = async (req, res) => {
    try {
        const categorias = await Categoria.find().sort({ createdAt: -1 }); 
        res.json(categorias);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Erro no servidor.');
    }
};


exports.obterCategoriaPorId = async (req, res) => {
    try {
        const categoria = await Categoria.findById(req.params.id);

        if (!categoria) {
            return res.status(404).json({ msg: 'Categoria não encontrada.' });
        }

        res.json(categoria);
    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Categoria não encontrada.' });
        }
        res.status(500).send('Erro no servidor.');
    }
};

exports.atualizarCategoria = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ erros: errors.array() });
    }

    const { nome } = req.body;

    try {
        let categoria = await Categoria.findById(req.params.id);

        if (!categoria) {
            return res.status(404).json({ msg: 'Categoria não encontrada.' });
        }

        // Verifica se o novo nome já existe para outra categoria 
        const categoriaExistente = await Categoria.findOne({ nome });
        if (categoriaExistente && categoriaExistente._id.toString() !== req.params.id) {
            return res.status(400).json({ msg: 'Já existe uma categoria com este nome.' });
        }

        categoria.nome = nome;
        await categoria.save();

        res.json({ msg: 'Categoria atualizada com sucesso.', categoria });

    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Categoria não encontrada.' });
        }
        res.status(500).send('Erro no servidor.');
    }
};


exports.deletarCategoria = async (req, res) => {
    try {
        const categoria = await Categoria.findById(req.params.id);

        if (!categoria) {
            return res.status(404).json({ msg: 'Categoria não encontrada.' });
        }

        
        await Categoria.deleteOne({ _id: req.params.id });

        res.json({ msg: 'Categoria removida com sucesso.' });

    } catch (err) {
        console.error(err.message);
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Categoria não encontrada.' });
        }
        res.status(500).send('Erro no servidor.');
    }
};