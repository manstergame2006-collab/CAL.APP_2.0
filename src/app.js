const express = require('express');
const path = require('path');

const apiRoutes = require('./presentation/routes/routes');

const app = express();

// Configuración del servidor
app.use(express.json({ limit: '100kb' }));

// Mostrar la interfaz original de Cal.app
app.use(express.static(path.join(__dirname, '../public')));
app.use('/node_modules', express.static(path.join(__dirname, '../node_modules')));

// Conectar las rutas de la API
app.use('/api', apiRoutes);

// Verificar el estado del servidor
app.get('/api/health', (req, res) => {
  res.status(200).json({
    exito: true,
    estado: 'servidor activo'
  });
});

// Ruta para recursos inexistentes
app.use((req, res) => {
  res.status(404).json({
    exito: false,
    error: 'Recurso no encontrado.'
  });
});

module.exports = app;
