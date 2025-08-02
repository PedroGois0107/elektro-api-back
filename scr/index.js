require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const categoriaRoutes = require('./routes/categoriaRoutes');
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('src/uploads'));


// O Mongoose é uma biblioteca de modelagem de objetos (ODM) para Node.js e MongoDB.
// Ele fornece uma maneira de interagir com o MongoDB de forma mais estruturada,
// definindo schemas para seus dados e facilitando operações CRUD (Criar, Ler, Atualizar, Deletar).
// Conexão com o Mongo
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Conectado ao MongoDB!'))
    .catch(err => console.error('Erro ao conectar ao MongoDB:', err));

// Rotas
// Importa o módulo de rotas específico para operações relacionadas a categorias.
const authRoutes = require('./routes/authRoutes');
app.use('/auth', authRoutes);


// Importa o arquivo de rotas de produtos e associa as rotas definidas em produtosRoutes.js ao caminho /produtos
const produtosRoutes = require('./routes/produtosRoutes'); 
app.use('/produtos', produtosRoutes); 

// Cria uma instância do aplicativo Express.'app' é a convenção para a sua aplicação Express principal, onde dá pra configurar os middlewares e associará as rotas.

app.use('/api/categoria', categoriaRoutes);

//Padrão da porta do servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));