const historialRepository =
  require('../../persistence/repositories/JsonHistorialRepository');

class ConsultarHistorialUseCase {

  ejecutar() {
    return historialRepository.obtenerTodos();
  }

}

module.exports = new ConsultarHistorialUseCase();