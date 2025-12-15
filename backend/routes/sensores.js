const express = require('express');
const autenticarJWT = require('../middleware/auth');
const { sensores } = require('../data/database');

const router = express.Router();

// Aplica autenticação JWT
router.use(autenticarJWT);

// Lista sensores
router.get('/', (req, res) => {
  res.json(sensores);
});

// Beep no sensor
router.post('/beep/:id', (req, res) => {
  const sensorId = parseInt(req.params.id, 10);
  const sensor = sensores.find(s => s.id === sensorId);
  if (!sensor) return res.status(404).json({ message: 'Sensor não encontrado' });

  res.json({ message: `Beep emitido no sensor ${sensor.nome}` });
});

module.exports = router;
