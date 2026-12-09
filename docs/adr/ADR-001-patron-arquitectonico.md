# ADR-001: Adopción de Arquitectura en 4 Capas en el Servidor

- **Estado:** Aceptada
- **Fecha:** 2026-11-26
- **Drivers y ADD relacionados:** `QA-01` (Mantenibilidad), `CON-01` (Separar responsabilidades), `Iteración 1 ADD`.

## Contexto y Problema
El sistema `CAL.APP_2.0` requiere crecer de una calculadora simple en cliente a una aplicación cliente-servidor verificable, evitando que la lógica matemática quede mezclada con las rutas HTTP o la interfaz web.

## Alternativas Consideradas
1. **Script monolítico único en Express (`app.js` con lógica directa):**
   - *Beneficios:* Rápido de programar inicialmente, pocos archivos.
   - *Costos/Riesgos:* Alto acoplamiento, difícil de probar unitariamente sin levantar el servidor HTTP.
2. **Arquitectura en 4 Capas (`presentation`, `application`, `domain`, `persistence`):**
   - *Beneficios:* Aísla el dominio matemático, facilita pruebas con Vitest/Supertest y permite cambiar la persistencia o la UI sin afectar el negocio.
   - *Costos/Riesgos:* Mayor número de archivos y necesidad de controlar dependencias entre carpetas.

## Decisión y Justificación
Se elige la **Alternativa 2 (Arquitectura en 4 Capas)** porque satisface directamente el driver `QA-01` y permite validar reglas de dependencia estáticas con `dependency-cruiser`.

## Consecuencias, Riesgos y Mitigaciones
- **Positivas:** Código modular, alta testabilidad (`tests/flujos.test.js`) y contratos claros (`docs/openapi.yaml`).
- **Negativas:** Mayor curva inicial de navegación entre carpetas.
- **Riesgo y mitigación:** Riesgo de importar capas prohibidas (ej. `domain` importando `presentation`); mitigado mediante validación automática con `.dependency-cruiser.cjs`.
- **Evidencia de verificación:** Grafo de dependencias generado en `docs/dependency-graph-graphviz.svg` sin ciclos ni violaciones.

## Condiciones de Revisión
Se revisará esta decisión si el sistema requiere escalar hacia microservicios independientes por dominio de cálculo complejo.
