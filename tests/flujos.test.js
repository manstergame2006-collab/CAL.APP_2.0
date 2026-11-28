import {
  describe,
  it,
  expect,
  beforeEach,
  afterAll
} from 'vitest';

import request from 'supertest';

import app from '../src/app.js';

import historialRepository from '../src/persistence/repositories/JsonHistorialRepository.js';


describe('Flujos principales de Cal.app - API REST', () => {

  // Limpiar el historial antes de cada prueba
  beforeEach(() => {
    historialRepository.limpiar();
  });

  // Limpiar el historial al terminar todas las pruebas
  afterAll(() => {
    historialRepository.limpiar();
  });


  // 1. Prueba de cálculo aritmético
  it('Calcula una expresión aritmética y la persiste', async () => {

    const response = await request(app)
      .post('/api/calcular')
      .send({
        expresion: '2 + 3 * 4'
      });

    expect(response.status).toBe(200);
    expect(response.body.exito).toBe(true);
    expect(response.body.datos.resultado).toBe(14);
    expect(response.body.datos.expresion).toBe('2 + 3 * 4');

  });


  // 2. Prueba de funciones científicas
  it('Admite funciones científicas', async () => {

    const response = await request(app)
      .post('/api/calcular')
      .send({
        expresion: 'sqrt(16) + 6'
      });

    expect(response.status).toBe(200);
    expect(response.body.datos.resultado).toBe(10);

  });


  // 3. Rechazar expresiones vacías
  it('Rechaza una expresión vacía', async () => {

    const response = await request(app)
      .post('/api/calcular')
      .send({
        expresion: ''
      });

    expect(response.status).toBe(400);
    expect(response.body.exito).toBe(false);

  });


  // 4. Rechazar sintaxis incorrecta
  it('Rechaza una expresión con sintaxis inválida', async () => {

    const response = await request(app)
      .post('/api/calcular')
      .send({
        expresion: '2 + * 5'
      });

    expect(response.status).toBe(400);
    expect(response.body.exito).toBe(false);

  });


  // 5. Rechazar resultados infinitos
  it('Rechaza división por cero', async () => {

    const response = await request(app)
      .post('/api/calcular')
      .send({
        expresion: '10 / 0'
      });

    expect(response.status).toBe(400);
    expect(response.body.exito).toBe(false);

    expect(response.body.error).toContain(
      'indefinido o infinito'
    );

  });


  // 6. Consultar historial
  it('Devuelve los cálculos guardados', async () => {

    await request(app)
      .post('/api/calcular')
      .send({
        expresion: '7 * 8'
      });

    const response = await request(app)
      .get('/api/historial');

    expect(response.status).toBe(200);
    expect(response.body.exito).toBe(true);
    expect(response.body.datos).toHaveLength(1);
    expect(response.body.datos[0].resultado).toBe(56);

  });


  // 7. Eliminar historial
  it('Limpia el historial', async () => {

    await request(app)
      .post('/api/calcular')
      .send({
        expresion: '5 + 5'
      });

    const response = await request(app)
      .delete('/api/historial');

    expect(response.status).toBe(200);
    expect(response.body.exito).toBe(true);

    const historial = await request(app)
      .get('/api/historial');

    expect(historial.status).toBe(200);
    expect(historial.body.datos).toHaveLength(0);

  });


  // 8. Comprobar estado del servidor
  it('Comprueba que el servidor está activo', async () => {

    const response = await request(app)
      .get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body.exito).toBe(true);
    expect(response.body.estado).toBe('servidor activo');

  });

});
