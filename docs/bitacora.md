# Bitácora de incrementos y cambios

## Incremento 1 — Organización del monolito

- Fecha: 26/11/2026
- Driver: Separar responsabilidades.
- Cambios: Organización de las cuatro capas (`presentation`, `application`, `domain`, `persistence`).
- Pruebas: Estructura base verificada.
- Resultado: Arquitectura en capas preparada.

## Incremento 2 — Primer flujo de cálculo

- Fecha: 26/11/2026
- Driver: Ejecutar cálculos mediante HTTP.
- Cambios: Implementación de casos de uso (`CalcularUseCase`, `ConsultarHistorialUseCase`, `LimpiarHistorialUseCase`), dominio (`CalculadoraService`, `Calculo`, `DomainError`) y repositorio (`JsonHistorialRepository`).
- Pruebas: Casos de éxito y manejo de errores de dominio.
- Resultado: Flujo principal implementado.

## Incremento 3 — Contrato API

- Fecha: 26/11/2026
- Driver: Documentar operaciones HTTP.
- Cambios: Especificación de endpoints, esquemas y códigos de respuesta (`200`, `400`, `500`) en `docs/openapi.yaml`.
- Pruebas: Revisión de consistencia entre rutas y contrato.
- Resultado: Contrato documentado y alineado con la API.

## Incremento 4 — Verificación e integración cliente-servidor

- Fecha: 27/11/2026
- Driver: Resolver todos los cálculos en el servidor y validar flujos completos.
- Comandos: `npm install`, `npm start`, `npm test`.
- Cambios: Corrección de rutas e importaciones entre capas, migración de cálculos del cliente (`public/script.js`) hacia la API REST (`/api/calcular`, `/api/historial`) y carga local de librerías de visualización.
- Pruebas: Ejecución de `tests/flujos.test.js` con Vitest y Supertest (**8/8 pruebas aprobadas**: aritmética, funciones científicas, validación de expresiones vacías/inválidas, división por cero, consulta/limpieza de historial y `/api/health`).
- Resultado: Sistema verificado, funcional de extremo a extremo y listo para entrega.
