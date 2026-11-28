const CalcularUseCase = require('../../application/use-cases/CalcularUseCase');
const ConsultarHistorialUseCase = require('../../application/use-cases/ConsultarHistorialUseCase');
const LimpiarHistorialUseCase = require('../../application/use-cases/LimpiarHistorialUseCase');

class CalculadoraController {
  static async calcular(req, res) {
    try {
      const { expresion, tipo, limiteA, limiteB } = req.body;

      const calculo = await CalcularUseCase.ejecutar({
        expresion,
        tipo,
        limiteA,
        limiteB
      });

      return res.status(200).json({
        exito: true,
        datos: calculo,
        resultado: calculo.resultado,
        puntos: calculo.puntos
      });
    } catch (error) {
      const status = error.name === 'DomainError' ? 400 : 500;
      return res.status(status).json({
        exito: false,
        error: error.message
      });
    }
  }

  static async obtenerHistorial(req, res) {
    try {
      const historial = await ConsultarHistorialUseCase.ejecutar();
      return res.status(200).json({
        exito: true,
        datos: historial
      });
    } catch (error) {
      return res.status(500).json({
        exito: false,
        error: error.message
      });
    }
  }

  static async limpiarHistorial(req, res) {
    try {
      await LimpiarHistorialUseCase.ejecutar();
      return res.status(200).json({
        exito: true,
        mensaje: 'Historial limpiado correctamente'
      });
    } catch (error) {
      return res.status(500).json({
        exito: false,
        error: error.message
      });
    }
  }
}

module.exports = CalculadoraController;
