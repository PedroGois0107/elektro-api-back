const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const { enviarEmail } = require('../services/emailService'); 

exports.register = async (req, res) => {
  // Verifica se há erros de validação
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ erros: errors.array() });
  }

  try {
    const { nome, email, senha } = req.body;

    console.log('---------- Nova Tentativa de Registro ----------');
    console.log('Email para registro:', email);
    console.log('Senha para registro (plaintext):', senha);

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      console.log('DEBUG: Email já cadastrado:', email);
      return res.status(400).json({ msg: 'Email já cadastrado' });
    }

    // A senha será criptografada automaticamente pelo middleware 'pre save' no modelo User.js
    const newUser = await User.create({
      nome,
      email,
      senha // A senha será hashed pelo middleware do Mongoose
    });

    //Sei que essa linha está dando erro mas não tive tempo para descobrir o motivo, então comentei.
    // await enviarEmail(email, 'Bem-vindo ao Elektro!', `<p>Olá ${nome},</p><p>Seu cadastro foi realizado com sucesso!</p>`);

    console.log('DEBUG: Usuário registrado com sucesso:', newUser.email);
    res.status(201).json({ msg: 'Usuário criado com sucesso' });
  } catch (err) {
    console.error('ERRO INTERNO NO REGISTRO:', err);
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  // Verifica se há erros de validação
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ erros: errors.array() });
  }

  try {
    const { email, senha } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ msg: 'Usuário não encontrado' });
    }

    // --- Comparação da senha ---
    const senhaOk = await user.comparePassword(senha);

    if (!senhaOk) {
      console.log('DEBUG: Senha incorreta para o email:', email);
      return res.status(401).json({ msg: 'Senha incorreta' });
    }

    // --- Se a senha estiver correta, gera o token ---
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );


  } catch (err) {
    console.error('ERRO INTERNO NO LOGIN:', err);
    res.status(500).json({ error: err.message });
  }
};