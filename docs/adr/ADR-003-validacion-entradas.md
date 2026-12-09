# ADR-003: Validación Centralizada en el Servidor y Manejo Explícito con DomainError

- **Estado:** Aceptada
- **Fecha:** 2026-11-27
- **Drivers y ADD relacionados:** `QA-02` (Confiabilidad / Robustez ante entradas inválidas), `RF-01`, `Iteración 1 ADD`.

## Contexto y Problema
Las expresiones matemáticas enviadas por el usuario pueden contener errores de sintaxis, operaciones no permitidas o divisiones por cero, lo que podría provocar caídas del servidor (`500 Internal Server Error`) o resultados inconsistentes si solo se valida en el navegador.

## Alternativas Consideradas
1. **Validación únicamente en el frontend (`public/script.js`):**
   - *Beneficios:* Respuesta visual inmediata sin peticiones de red.
   - *Costos/Riesgos:* Cualquier cliente que consuma la API REST directamente puede enviar datos corruptos y provocar fallos no controlados.
2. **Validación centralizada en `CalculadoraService` con excepciones tipadas (`DomainError`):**
   - *Beneficios:* Garantiza integridad en el servidor, estandariza respuestas HTTP `400` según `docs/openapi.yaml` y mantiene reglas únicas.
   - *Costos/Riesgos:* Requiere mapeo explícito de errores de dominio a códigos HTTP en `presentation`.

## Decisión y Justificación
Se elige la **Alternativa 2 (Validación centralizada en `domain` con `DomainError`)** para proteger la integridad del núcleo de negocio y cumplir el contrato API documentado.

## Consecuencias, Riesgos y Mitigaciones
- **Positivas:** Cero caídas del servidor ante entradas malformadas y respuestas HTTP predecibles (`200`, `400`, `500`).
- **Negativas:** Cada nueva regla de validación debe registrarse tanto en `CalculadoraService` como en el esquema de `openapi.yaml`.
- **Riesgo y mitigación:** Desalineación entre los mensajes de error del backend y la documentación; mitigado validando los códigos de estado en `tests/flujos.test.js`.
- **Evidencia de verificación:** Casos de prueba negativos aprobados en `tests/flujos.test.js` (división por cero y expresiones inválidas).

## Condiciones de Revisión
Se revisará si se incorporan expresiones simbólicas avanzadas que requieran un motor de análisis léxico/sintáctico externo.
