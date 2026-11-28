const CalculadoraService = require('../../domain/services/CalculadoraService');
const Calculo = require('../../domain/entities/Calculo');
const historialRepository = require('../../persistence/repositories/JsonHistorialRepository');

class CalcularUseCase {
  static async ejecutar({ expresion, tipo = 'aritmetica', limiteA = null, limiteB = null }) {
    // 1. Ejecutar la lógica matemática en el dominio
    const evaluacion = CalculadoraService.evaluar({
      expresion,
      tipo,
      limiteA,
      limiteB
    });

    // 2. Crear la entidad de dominio (o registro estructurado)
    let registro;
    try {
      registro = new Calculo({
        expresion: expresion.trim(),
        resultado: evaluacion.resultado,
        tipo
      });
    } catch {
      // Respaldo en caso de que tu clase Calculo reciba argumentos posicionales (expresion, resultado)
      registro = new Calculo(expresion.trim(), evaluacion.resultado);
    }

    // Construir objeto plano para devolver y persistir
    const calculoGuardado = {
      id: registro.id || Date.now().toString(),
      tipo: registro.tipo || tipo,
      expresion: registro.expresion || expresion.trim(),
      resultado: registro.resultado !== undefined ? registro.resultado : evaluacion.resultado,
      puntos: evaluacion.puntos || null,
      fecha: registro.fecha || new Date().toISOString()
    };

    // 3. Guardar en la capa de persistencia
    if (typeof historialRepository.guardar === 'function') {
      await historialRepository.guardar(calculoGuardado);
    } else if (typeof historialRepository.agregar === 'function') {
      await historialRepository.agregar(calculoGuardado);
    }

    return calculoGuardado;
  }
}

module.exports = CalcularUseCase;
