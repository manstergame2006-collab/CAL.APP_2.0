const fs = require('fs');
const path = require('path');

class JsonHistorialRepository {

  constructor(
    filePath = path.join(
      __dirname,
      '../data/historial.json'
    )
  ) {
    this.filePath = filePath;
    this.asegurarArchivo();
  }

  asegurarArchivo() {

    fs.mkdirSync(
      path.dirname(this.filePath),
      { recursive: true }
    );

    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(
        this.filePath,
        '[]\n',
        'utf8'
      );
    }
  }

  obtenerTodos() {

    this.asegurarArchivo();

    try {

      const contenido = fs.readFileSync(
        this.filePath,
        'utf8'
      );

      const datos = JSON.parse(contenido || '[]');

      return Array.isArray(datos) ? datos : [];

    } catch (error) {

      throw new Error(
        'No se pudo leer el historial almacenado.'
      );

    }
  }

  guardar(calculo) {

    const registro =
      typeof calculo.toJSON === 'function'
        ? calculo.toJSON()
        : calculo;

    const historial = this.obtenerTodos();

    historial.unshift(registro);

    this.escribir(historial);

    return registro;
  }

  limpiar() {
    this.escribir([]);
    return true;
  }

  escribir(datos) {

    this.asegurarArchivo();

    const temporal = `${this.filePath}.tmp`;

    fs.writeFileSync(
      temporal,
      JSON.stringify(datos, null, 2),
      'utf8'
    );

    fs.renameSync(temporal, this.filePath);
  }

}

module.exports = new JsonHistorialRepository();