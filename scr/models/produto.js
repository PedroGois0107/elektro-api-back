// src/models/Produto.js
const mongoose = require('mongoose');
const Schema = mongoose.Schema; // Usaremos Schema para definir referências

const ProdutoSchema = new mongoose.Schema({
    nome: { // Mapeia para "Nome" na modelagem
        type: String,
        required: true,
        trim: true
    },
    preco: { 
        type: Number, 
        required: true,
        min: 0 
    },
    descricao: { 
        type: String,
        required: true,
        trim: true
    },
    imagem: { 
        type: String,
        required: false 
    },
    
    usuario_id: { 
        type: Schema.Types.ObjectId, 
        ref: 'User', 
        required: true 
    },
    
    categoria_id: { 
        type: Schema.Types.ObjectId,
        ref: 'Categoria', 
        required: false 
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Middleware para atualizar a data de atualização automaticamente
ProdutoSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('Produto', ProdutoSchema);