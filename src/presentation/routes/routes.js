const express = require('express');
const router = express.Router();
const CalculadoraController = require('../controller/CalculadoraController');

// Flujo 1: Realizar un cálculo (aritmética, álgebra, integral, matrices, etc.)
router.post('/calcular', (req, res) => CalculadoraController.calcular(req, res));

// Flujo 2: Consultar historial guardado en persistencia
router.get('/historial', (req, res) => CalculadoraController.obtenerHistorial(req, res));

// Flujo 3: Limpiar historial guardado en persistencia
router.delete('/historial', (req, res) => CalculadoraController.limpiarHistorial(req, res));

module.exports = router;

