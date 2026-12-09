# Iteración 1 ADD — Descomposición de la Lógica de Cálculo y Separación de Responsabilidades

## 1. Driver Priorizado Seleccionado
- **ID del Driver:** `QA-01` (Atributo de Calidad: Mantenibilidad / Modificabilidad) — vinculado a `RF-01` (*Ejecutar cálculos mediante HTTP*) y `CON-01` (*Arquitectura monolítica en 4 capas*).
- **Escenario de Calidad (QA-01):**
  - **Fuente:** Desarrollador del equipo de mantenimiento.
  - **Estímulo:** Solicitud de agregar o modificar una operación matemática o regla de validación de negocio sin alterar la interfaz web ni el almacenamiento.
  - **Artefacto:** Módulo de Dominio y Aplicación del servidor (`src/domain`, `src/application`).
  - **Entorno:** Tiempo de desarrollo y pruebas automatizadas (`npm test` con Vitest).
  - **Respuesta:** El cambio se realiza de forma aislada en las reglas de dominio sin romper los endpoints HTTP ni la interfaz cliente.
  - **Medida de respuesta:** 100 % de las pruebas unitarias y de integración (`tests/flujos.test.js`, 8/8 aprobadas) pasan sin modificar las capas `presentation` ni `persistence`.
- **Origen, Prioridad y Riesgo que Reduce:**
  - **Origen:** Registrado en `docs/bitacora.md` (*Incremento 1: Separar responsabilidades* e *Incremento 4: Resolver todos los cálculos en el servidor*).
  - **Prioridad:** Alta (Crítico para evitar acoplamiento entre la vista cliente y la lógica matemática).
  - **Riesgo reducido:** Reduce la incertidumbre de propagación de cambios (efecto dominó) cuando se incorporan nuevas funciones científicas o financieras.

## 2. Elemento del Sistema a Descomponer
- **Elemento seleccionado:** Núcleo del servidor (`CAL.APP_2.0` Backend).
- **Responsabilidad actual / Problema de diseño:** En versiones iniciales (`public/script.js`), los cálculos se ejecutaban directamente en el navegador junto con la manipulación del DOM, dificultando la validación centralizada, la auditoría del historial y las pruebas automatizadas.

## 3. Concepto de Diseño Aplicado (Patrón y Tácticas)
- **Patrón Arquitectónico:** Arquitectura en Capas (*Layered Architecture* de 4 niveles: `presentation`, `application`, `domain`, `persistence`) combinada con Inyección de Dependencias.
- **Tácticas de Modificabilidad:** *Separación de responsabilidades* (encapsular reglas matemáticas en `domain`) y *Ocultamiento de información* mediante interfaces de repositorio.
- **Trade-off aceptado:** Se acepta un ligero incremento en la cantidad de archivos y clases (`UseCase`, `Service`, `Repository`) y una mínima latencia de red HTTP frente a ejecutar cálculos locales en el navegador, a cambio de alta cohesión, bajo acoplamiento y facilidad de prueba.

## 4. Detalle del Módulo Resultante (`src/domain` y `src/application`)
- **Responsabilidad principal:** Orquestar las solicitudes de cálculo (`CalcularUseCase`), validar expresiones matemáticas (`CalculadoraService`), gestionar errores de negocio (`DomainError`) y coordinar el historial (`ConsultarHistorialUseCase`, `LimpiarHistorialUseCase`).
- **Límites:** No conoce detalles de Express/HTTP (`req`, `res`), ni estructura del HTML/DOM, ni formato físico del archivo JSON en disco.
- **Elementos internos:**
  - `CalculadoraService`: Ejecuta operaciones aritméticas y científicas validando divisores y sintaxis.
  - `Calculo`: Entidad de dominio que representa expresión, resultado y marca de tiempo.
  - `DomainError`: Excepción controlada para entradas inválidas (ej. división por cero).
  - `CalcularUseCase` / `ConsultarHistorialUseCase` / `LimpiarHistorialUseCase`: Orquestadores de flujo.
- **Interfaces y Entradas/Salidas:**
  - Entrada: DTO `{ expresion: string }` recibido desde `presentation`.
  - Salida: Objeto `{ expresion, resultado, fecha }` o `DomainError` mapeado a HTTP `400`.
- **Colaboraciones y Dependencias permitidas:**
  - `presentation` -> depende únicamente de `application`.
  - `application` -> depende de `domain` y de la abstracción del repositorio de `persistence`.
  - `domain` -> sin dependencias externas (núcleo puro).
- **Decisiones internas ocultas:** Algoritmo interno de evaluación matemática y estructura de almacenamiento de `JsonHistorialRepository`.

## 5. Flujo de Colaboración y Evidencia de Verificación
- **Flujo:** El cliente envía `POST /api/calcular` -> `presentation` delega a `CalcularUseCase` -> `CalculadoraService` valida y calcula -> `JsonHistorialRepository` persiste el resultado -> se retorna JSON `200 OK` (o `400 Bad Request` ante `DomainError`).
- **Evidencia de verificación:** Ejecución de pruebas automatizadas con Vitest y Supertest (`tests/flujos.test.js`, 8/8 aprobadas) y verificación de reglas de dependencia mediante `dependency-cruiser` (`docs/dependency-graph-graphviz.svg`).

## 6. Riesgos Pendientes y Refinamiento Futuro
- **Riesgo pendiente:** Concurrencia de escritura simultánea sobre el archivo JSON plano en `persistence`.
- **Refinamiento futuro:** En una Iteración 2, migrar `JsonHistorialRepository` hacia una base de datos transaccional (SQLite/PostgreSQL) sin alterar `domain` ni `application` (ver `ADR-002`).

## Referencias Cruzadas
- **Drivers:** `QA-01`, `RF-01`, `CON-01`
- **Decisiones Arquitectónicas:** `ADR-001`, `ADR-002`, `ADR-003`
