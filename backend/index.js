const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const sensoresRoutes = require('./routes/sensores');

const app = express();
const PORT = 3000;

// Configuração CORS
app.use(cors({
  origin: 'http://localhost:4200',
  methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/sensores', sensoresRoutes);

app.get('/', (req, res) => res.send('Servidor backend rodando!'));

app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
