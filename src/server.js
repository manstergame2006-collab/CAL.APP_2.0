const app = require('./app');
const PORT = Number(process.env.PORT) || 3000;

app.listen(PORT, () => {
  console.log('========================================');
  console.log(' CAL.APP - CALCULADORA CIENTÍFICA');
  console.log('========================================');
  console.log(`Servidor activo en http://localhost:${PORT}`);
  console.log(`Estado: http://localhost:${PORT}/api/health`);
});