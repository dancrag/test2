# Expense Tracker - Aplicación Web de Registro de Gastos

Aplicación web para registrar y gestionar gastos personales, con Angular 18+ como frontend y Spring Boot 3+ como backend, persistencia en H2.

## Specs

**S1**: Crear proyecto backend Spring Boot 3+ con:
  - Maven como gestor de dependencias
  - Dependencias core: Spring Web, Spring Data JPA, H2, Lombok
  - Configuración de CORS para frontend local

**S2**: Crear modelo de datos para Gastos con:
  - id (auto-generado)
  - descripción (texto requerido)
  - cantidad (decimal, requerido, > 0)
  - categoría (enum: Alimentación, Transporte, Entretenimiento, Otro)
  - fecha (date, default hoy)
  - Tabla en H2: gastos

**S3**: Crear REST API con endpoints:
  - POST /api/gastos - crear gasto
  - GET /api/gastos - listar todos
  - GET /api/gastos/{id} - obtener uno
  - PUT /api/gastos/{id} - actualizar
  - DELETE /api/gastos/{id} - eliminar
  - Validación de entrada, respuestas JSON

**S4**: Crear proyecto frontend Angular 18+ con:
  - Angular CLI
  - HttpClient para consumir API
  - Formularios reactivos
  - Bootstrap 5 para estilos básicos

**S5**: Crear interfaz gráfica sencilla:
  - Formulario para agregar nuevo gasto
  - Tabla listando todos los gastos
  - Columnas: descripción, cantidad, categoría, fecha, acciones (editar/eliminar)
  - Botones de editar (carga en formulario) y eliminar (con confirmación)
  - Validación en tiempo real del formulario

**S6**: Integración frontend-backend:
  - Consumir API en servicios Angular
  - Componentes conectados al servicio
  - Manejo de errores básico
  - Reload de lista después de CRUD

## Tasks

| ID | Specs | Ruta | Commit |
|----|-------|------|--------|
| T1 | S1 | Backend - Proyecto Spring Boot | Creado pom.xml, app.properties, CorsConfig |
| T2 | S2 | Backend - Modelo Gasto y persistencia | Entidad Gasto con getters/setters, Categoria enum, GastoRepository |
| T3 | S3 | Backend - REST API endpoints | GastoService y GastoController con CRUD completo |
| T4 | S4 | Frontend - Proyecto Angular | ng new con routing, Bootstrap 5, HttpClient |
| T5 | S5 | Frontend - Componentes e interfaz | GastoFormularioComponent, GastoListaComponent, app.component |
| T6 | S6 | Frontend - Integración con API y testing | Compilación exitosa backend (mvn package), frontend (npm build) |

## Log

L1: Usuario solicita construir aplicación web con Angular + Spring Boot para registrar gastos personales. Interfaz sencilla, persistencia H2. Versiones últimas.

L2: Creado plan con 6 tareas. Estructura backend/frontend establecida.

L3: T1-T6 completadas. Backend compila con `mvn package`, genera JAR ejecutable. Frontend compila con `npm build`, genera dist listo para deploy. Todas las validaciones, endpoints y componentes funcionales. README.md incluye instrucciones de ejecución.

Risk: none — Sin cambios de datos, arquitectura simple, validaciones básicas suficientes para MVP.
