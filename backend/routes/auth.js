const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { usuarios } = require('../data/database');

const router = express.Router();
const SECRET = 'segredo_supersecreto';

// Registro
router.post('/register', async (req, res) => {
  try {
    const { nome, email, senha } = req.body;
    if (!nome || !email || !senha) return res.status(400).json({ message: 'Todos os campos são obrigatórios' });

    if (usuarios.find(u => u.email === email)) return res.status(400).json({ message: 'Email já cadastrado' });

    const senhaHash = await bcrypt.hash(senha, 10);
    const novoUser = { id: usuarios.length + 1, nome, email, senhaHash };
    usuarios.push(novoUser);

    res.status(201).json({ message: 'Usuário criado com sucesso' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, senha } = req.body;
    if (!email || !senha) return res.status(400).json({ message: 'Email e senha obrigatórios' });

    const user = usuarios.find(u => u.email === email);
    if (!user) return res.status(400).json({ message: 'Usuário não encontrado' });

    const senhaValida = await bcrypt.compare(senha, user.senhaHash);
    if (!senhaValida) return res.status(400).json({ message: 'Senha incorreta' });

    const token = jwt.sign({ id: user.id, nome: user.nome, email: user.email }, SECRET, { expiresIn: '1h' });
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erro interno do servidor' });
  }
});

// Renomear sensor
router.put('/:id', (req, res) => {
  const sensorId = parseInt(req.params.id, 10);
  const { nome } = req.body;

  if (!nome || nome.trim() === '') {
    return res.status(400).json({ message: 'Nome do sensor não pode ser vazio' });
  }

  const sensor = sensores.find(s => s.id === sensorId);
  if (!sensor) return res.status(404).json({ message: 'Sensor não encontrado' });

  sensor.nome = nome;
  res.json({ message: `Sensor ${sensor.id} renomeado para ${sensor.nome}`, sensor });
});

// Enviar código de recuperação
router.post('/recuperar-senha', (req, res) => {
  const { email } = req.body;
  const user = usuarios.find(u => u.email === email);
  if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });

  // Aqui você geraria um código real e enviaria por email
  user.codigoRecuperacao = '1234';
  res.json({ message: `Código enviado para ${email}` });
});

// Validar código
router.post('/validar-codigo', (req, res) => {
  const { email, codigo } = req.body;
  const user = usuarios.find(u => u.email === email);
  if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });

  if (user.codigoRecuperacao === codigo) {
    res.json({ message: 'Código válido' });
  } else {
    res.status(400).json({ message: 'Código inválido' });
  }
});

// Redefinir senha
router.post('/reset-senha', async (req, res) => {
  const { email, novaSenha } = req.body;
  const user = usuarios.find(u => u.email === email);
  if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });

  user.senhaHash = await bcrypt.hash(novaSenha, 10);
  delete user.codigoRecuperacao;
  res.json({ message: 'Senha redefinida com sucesso' });
});


module.exports = router;
