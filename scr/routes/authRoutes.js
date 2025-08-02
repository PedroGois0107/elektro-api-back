const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { check, validationResult } = require('express-validator');


router.post('/register', [
  check('nome', 'Nome é obrigatório').not().isEmpty(),
  check('email', 'Email inválido').isEmail(),
  check('senha', 'A senha precisa ter no mínimo 6 caracteres').isLength({ min: 6 })
], authController.register);

router.post('/login', [
  check('email', 'Email inválido').isEmail(),
  check('senha', 'Senha é obrigatória').not().isEmpty()
], authController.login);


module.exports = router;
