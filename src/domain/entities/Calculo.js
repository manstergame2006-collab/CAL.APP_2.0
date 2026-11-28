const DomainError = require('../errors/DomainError');

class Calculo {

  constructor({
    expresion,
    resultado,
    id = Date.now(),
    fecha = new Date().toISOString()
  }) {

    if (
      typeof expresion !== 'string' ||
      !expresion.trim()
    ) {
      throw new DomainError(
        'La expresión matemática es obligatoria.'
      );
    }

    if (
      resultado === undefined ||
      resultado === null
    ) {
      throw new DomainError(
        'El resultado del cálculo es obligatorio.'
      );
    }

    this.id = id;
    this.fecha = fecha;
    this.expresion = expresion.trim();
    this.resultado = resultado;
  }

  toJSON() {
    return {
      id: this.id,
      fecha: this.fecha,
      expresion: this.expresion,
      resultado: this.resultado
    };
  }

}

module.exports = Calculo;