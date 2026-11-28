const historialRepository =
  require('../../persistence/repositories/JsonHistorialRepository');

class LimpiarHistorialUseCase {

  ejecutar() {
    historialRepository.limpiar();
    return true;
  }

}

module.exports = new LimpiarHistorialUseCase();