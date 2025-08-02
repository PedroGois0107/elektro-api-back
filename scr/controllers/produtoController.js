const Produto = require('../models/produto');
const User = require('../models/User');     
const Categoria = require('../models/categoria'); 

exports.createProduto = async (req, res) => {
    try {
        // Dados do corpo da requisição: nome, preco, descricao, usuario_id, categoria_id
    
        const { nome, preco, descricao, usuario_id, categoria_id } = req.body;
        // Informações da imagem do Multer
        const imagem = req.file ? req.file.filename : null; // Pega o nome do arquivo da imagem


        // 1. Validar campos obrigatórios 
        if (!nome || !preco || !descricao || !usuario_id) {
            return res.status(400).json({ message: 'Nome, preço, descrição e usuario_id são obrigatórios.' });
        }

        // 2. Verificar se o usuário existe (usuario_id)
        const userExists = await User.findById(usuario_id);
        if (!userExists) {
            return res.status(404).json({ message: 'Usuário não encontrado.' });
        }

        // 3. Verificar se a categoria existe 
        if (categoria_id) {
            const categoriaExists = await Categoria.findById(categoria_id);
            if (!categoriaExists) {
                return res.status(404).json({ message: 'Categoria não encontrada.' });
            }
        }

        // Cria uma nova instância do Produto com os dados
        const novoProduto = new Produto({
            nome,
            preco,
            descricao,
            imagem, // Salva apenas o nome do arquivo da imagem
            usuario_id,
            categoria_id
        });

        // Salva o novo produto no banco de dados
        await novoProduto.save();

        // Responde com sucesso e retorna o produto criado
        res.status(201).json({
            message: 'Produto criado com sucesso!',
            produto: novoProduto // Retorna o objeto completo do produto salvo
        });

    } catch (error) {
        console.error('Erro ao criar produto:', error);

        // Tratamento de erros específicos
        if (error.code === 11000) { 
             return res.status(409).json({ message: 'Nome de produto já existente ou outro campo único duplicado.' });
        }
        if (error.name === 'ValidationError') { 
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({ message: `Erro de validação: ${messages.join(', ')}` });
        }
        if (error.message && error.message.includes('Apenas imagens são permitidas')) { 
            return res.status(400).json({ message: error.message });
        }

        res.status(500).json({ message: 'Erro interno do servidor ao criar produto.' });
    }
};