# Expense Tracker - Aplicación Web de Registro de Gastos

Aplicación full-stack para registrar y gestionar gastos personales con Angular 18+ (frontend) y Spring Boot 3+ (backend).

## Estructura

```
test2/
├── backend/           # Spring Boot 3+ REST API
└── frontend/
    └── expense-tracker-frontend/  # Angular 18+ SPA
```

## Requisitos

- Java 21+
- Node.js 20+
- npm 12+
- Maven 3.8+

## Instalación y Ejecución

### Backend

```bash
cd backend
mvn clean package -DskipTests
java -jar target/expense-tracker-backend-1.0.0.jar
```

El servidor estará disponible en `http://localhost:8080`

Base de datos H2: `http://localhost:8080/h2-console`
- URL: `jdbc:h2:mem:expensedb`
- Usuario: `sa`
- Contraseña: (vacía)

### Frontend

```bash
cd frontend/expense-tracker-frontend
npm install
npm start
```

La aplicación estará disponible en `http://localhost:4200`

## API Endpoints

```
POST   /api/gastos           - Crear nuevo gasto
GET    /api/gastos           - Listar todos los gastos
GET    /api/gastos/{id}      - Obtener un gasto específico
PUT    /api/gastos/{id}      - Actualizar un gasto
DELETE /api/gastos/{id}      - Eliminar un gasto
```

## Modelos

### Gasto
- `id` (Long): ID auto-generado
- `descripcion` (String): Descripción del gasto (requerido, min 3 caracteres)
- `cantidad` (BigDecimal): Monto del gasto (requerido, > 0)
- `categoria` (Enum): ALIMENTACION, TRANSPORTE, ENTRETENIMIENTO, OTRO
- `fecha` (LocalDate): Fecha del gasto (default: hoy)

## Características

✅ Crear, leer, actualizar y eliminar gastos
✅ Categorización de gastos
✅ Interfaz responsive con Bootstrap 5
✅ Validación en tiempo real del formulario
✅ Tabla con cálculo automático del total
✅ Persistencia en base de datos H2
✅ CORS configurado para desarrollo local
✅ Componentes standalone de Angular

## Stack Tecnológico

**Backend:**
- Spring Boot 3.3.0
- Spring Data JPA
- H2 Database
- Java 21

**Frontend:**
- Angular 18.2.0
- TypeScript
- Bootstrap 5
- RxJS (Observables)

## Validaciones

### Formulario Frontend
- Descripción: requerida, mínimo 3 caracteres
- Cantidad: requerida, formato numérico, mayor a 0
- Categoría: selección obligatoria
- Fecha: requerida

### API Backend
- Validación de cantidad > 0
- Manejo de excepciones y errores HTTP

## Desarrollo

El proyecto utiliza:
- Maven para el backend
- npm/Angular CLI para el frontend
- Componentes standalone de Angular (sin módulos)
- Constructor injection en lugar de Lombok para máxima compatibilidad

---

**Versión:** 1.0.0  
**Fecha:** Diciembre 2024
