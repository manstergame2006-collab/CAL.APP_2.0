const math = require('mathjs');
const DomainError = require('../errors/DomainError');

class CalculadoraService {
  /**
   * Resuelve cualquier operación solicitada desde el caso de uso
   */
  static evaluar({ expresion, tipo = 'aritmetica', limiteA = null, limiteB = null }) {
    if (!expresion || typeof expresion !== 'string' || !expresion.trim()) {
      throw new DomainError('La expresión matemática es obligatoria.');
    }

    const exprLimpia = expresion.trim();

    switch (tipo) {
      case 'integral':
        return this.calcularIntegral(exprLimpia, limiteA, limiteB);

      case 'grafico':
        return this.generarPuntosGrafico(exprLimpia, limiteA ?? -10, limiteB ?? 10);

      case 'aritmetica':
      case 'algebra':
      default:
        return this.evaluarExpresion(exprLimpia);
    }
  }

  /**
   * 1. Evaluación aritmética o algebraica estándar
   */
  static evaluarExpresion(expresion) {
    try {
      const resultado = math.evaluate(expresion);

      if (resultado === undefined || resultado === null || Number.isNaN(resultado)) {
        throw new DomainError('La expresión no produjo un resultado válido.');
      }

      if (typeof resultado === 'number' && !Number.isFinite(resultado)) {
        throw new DomainError('El resultado es indefinido o infinito.');
      }


      return {
        resultado: typeof resultado === 'object' ? resultado.toString() : resultado,
        puntos: null
      };
    } catch (error) {
      if (error instanceof DomainError) throw error;
      throw new DomainError(`Expresión inválida: ${error.message}`);
    }
  }

  /**
   * 2. Cálculo de integral definida (Regla de Simpson) + puntos para graficar el área
   */
  static calcularIntegral(funcionStr, a, b) {
    const numA = Number(a);
    const numB = Number(b);

    if (a === null || b === null || Number.isNaN(numA) || Number.isNaN(numB)) {
      throw new DomainError('Los límites de integración (a y b) deben ser números válidos.');
    }

    try {
      const compilada = math.compile(funcionStr);
      const n = 200; // Subintervalos pares para regla de Simpson
      const h = (numB - numA) / n;

      let suma = compilada.evaluate({ x: numA }) + compilada.evaluate({ x: numB });
      const puntosX = [numA];
      const puntosY = [compilada.evaluate({ x: numA })];

      for (let i = 1; i < n; i++) {
        const x = numA + i * h;
        const y = compilada.evaluate({ x });
        suma += (i % 2 === 0 ? 2 : 4) * y;
        puntosX.push(Number(x.toFixed(4)));
        puntosY.push(Number(y.toFixed(4)));
      }

      puntosX.push(numB);
      puntosY.push(compilada.evaluate({ x: numB }));

      const area = Number(((h / 3) * suma).toFixed(6));

      return {
        resultado: area,
        puntos: { x: puntosX, y: puntosY }
      };
    } catch (error) {
      throw new DomainError(`No se pudo integrar la función "${funcionStr}": ${error.message}`);
    }
  }

  /**
   * 3. Generación de coordenadas (x, y) en el servidor para Plotly
   */
  static generarPuntosGrafico(funcionStr, minX = -10, maxX = 10) {
    try {
      const compilada = math.compile(funcionStr);
      const pasos = 150;
      const paso = (maxX - minX) / pasos;
      const puntosX = [];
      const puntosY = [];

      for (let i = 0; i <= pasos; i++) {
        const x = Number((minX + i * paso).toFixed(4));
        const y = compilada.evaluate({ x });
        if (typeof y === 'number' && Number.isFinite(y)) {
          puntosX.push(x);
          puntosY.push(Number(y.toFixed(4)));
        }
      }

      return {
        resultado: `Gráfico generado para f(x) = ${funcionStr}`,
        puntos: { x: puntosX, y: puntosY }
      };
    } catch (error) {
      throw new DomainError(`Error al evaluar la función para graficar: ${error.message}`);
    }
  }
}

module.exports = CalculadoraService;
