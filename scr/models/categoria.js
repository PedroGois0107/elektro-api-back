const mongoose = require('mongoose');

const CategoriaSchema = new mongoose.Schema({
    nome: { // Mapeia para "Nome" na modelagem
        type: String,
        required: true,
        unique: true, // Garante que o nome da categoria é único
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.models.Categoria || mongoose.model('Categoria', CategoriaSchema);