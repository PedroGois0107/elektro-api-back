const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true,
        trim: true // Remove espaços em branco do início e fim
    },
    email: {
        type: String,
        required: true,
        unique: true, // Garante que o email é único
        lowercase: true, // Converte email para minúsculas antes de salvar
        trim: true,
        match: [/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/, 'Por favor, insira um email válido.'] // Validação básica de email
    },
    senha: {
        type: String,
        required: true,
        minlength: 6 // Senha mínima de 6 caracteres
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Middleware para criptografar a senha antes de salvar
// 'pre' significa que esta função será executada ANTES de salvar um documento
UserSchema.pre('save', async function(next) {
    // Só criptografa a senha se ela foi modificada (ou é um novo usuário)
    if (!this.isModified('senha')) {
        return next();
    }
    const salt = await bcrypt.genSalt(10); // Gera um salt (valor aleatório)
    this.senha = await bcrypt.hash(this.senha, salt); // Criptografa a senha com o salt
    next(); // Continua para a próxima operação (salvar)
});

// Método para comparar a senha fornecida com a senha criptografada (usado no login)
UserSchema.methods.comparePassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.senha);
};

module.exports = mongoose.model('User', UserSchema);