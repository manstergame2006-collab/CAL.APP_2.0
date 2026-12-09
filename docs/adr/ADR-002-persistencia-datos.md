# ADR-002: Persistencia del Historial en Archivo JSON mediante Patrón Repositorio

- **Estado:** Aceptada
- **Fecha:** 2026-11-26
- **Drivers y ADD relacionados:** `RF-01` (Consultar y limpiar historial), `QA-01` (Modificabilidad), `Iteración 1 ADD`.

## Contexto y Problema
La aplicación necesita almacenar, consultar y limpiar el historial de cálculos realizados en el servidor sin requerir instalación de motores de base de datos externos en entornos académicos o de evaluación.

## Alternativas Consideradas
1. **Persistencia en memoria RAM (arreglos en variables globales):**
   - *Beneficios:* Latencia nula y cero configuración.
   - *Costos/Riesgos:* Los datos se pierden cada vez que se reinicia el servidor Node.js.
2. **Archivo JSON local encapsulado en `JsonHistorialRepository`:**
   - *Beneficios:* Persiste entre reinicios, cero dependencias externas y fácil inspección.
   - *Costos/Riesgos:* Rendimiento limitado ante miles de escrituras concurrentes.
3. **Base de datos relacional (PostgreSQL/MySQL):**
   - *Beneficios:* Alta concurrencia y transacciones ACID.
   - *Costos/Riesgos:* Complejidad innecesaria de despliegue y credenciales para el alcance actual.

## Decisión y Justificación
Se elige la **Alternativa 2 (`JsonHistorialRepository`)** porque garantiza persistencia real entre reinicios manteniendo simplicidad de despliegue, ocultando el formato JSON detrás de la capa `persistence`.

## Consecuencias, Riesgos y Mitigaciones
- **Positivas:** Portabilidad inmediata con `npm install && npm start`.
- **Negativas:** No apto para alta concurrencia multiusuario masiva.
- **Riesgo y mitigación:** Corrupción o bloqueo ante escrituras simultáneas; mitigado encapsulando el acceso en `JsonHistorialRepository` para permitir su reemplazo futuro sin tocar `application` ni `domain`.
- **Evidencia de verificación:** Pruebas de integración en `tests/flujos.test.js` verificando `GET /api/historial` y `DELETE /api/historial`.

## Condiciones de Revisión
Se revisará si el volumen de registros supera los 10,000 cálculos históricos o si se despliega con múltiples instancias simultáneas.
