# Docker - Expense Tracker

Configuración Docker Compose completa para ejecutar la aplicación (backend + frontend) en contenedores con persistencia de datos.

## Requisitos

- Docker 20.10+
- Docker Compose 2.0+

## Estructura

- **Dockerfile.backend** - Compilación multietapa de Spring Boot (Maven → Java 21)
- **Dockerfile.frontend** - Compilación multietapa de Angular (Node → Nginx)
- **docker-compose.yml** - Orquestación de servicios, volúmenes y redes
- **nginx.conf** - Configuración de proxy reverso y redirección de APIs
- **application.properties** - Configuración de Spring Boot con persistencia H2 a archivo

## Iniciar la aplicación

### Opción 1: Construir e iniciar todo

```bash
docker-compose up --build
```

La primera vez tardará unos minutos en compilar las imágenes.

### Opción 2: Solo iniciar (sin reconstruir)

```bash
docker-compose up
```

### Parar y limpiar

```bash
# Parar contenedores sin eliminar volúmenes (datos persisten)
docker-compose down

# Parar y eliminar TODO (incluidos volúmenes)
docker-compose down -v
```

## Acceso a la aplicación

| Servicio | URL | Descripción |
|----------|-----|-------------|
| **Frontend** | http://localhost | Interfaz Angular |
| **Backend** | http://localhost:8080 | API REST |
| **H2 Console** | http://localhost:8080/h2-console | Consola de BD (debugging) |

### Credenciales H2 Console
- **URL de JDBC:** `jdbc:h2:file:/app/data/expensedb`
- **Usuario:** `sa`
- **Contraseña:** (vacía)

## Persistencia de Datos

✅ La base de datos H2 se guarda en `/app/data/expensedb` dentro del contenedor  
✅ Mapeado a un volumen Docker nombrado: `expense-tracker-data`  
✅ Los datos persisten aunque pares los contenedores con `docker-compose down`  
✅ Se pierden solo si ejecutas `docker-compose down -v`

## Estructura de Contenedores

```
┌─────────────────────────────────────────────┐
│          Docker Compose Network             │
│  (expense-tracker-network - bridge)         │
├─────────────────────────────────────────────┤
│                                             │
│  ┌──────────────────┐    ┌────────────────┐│
│  │   FRONTEND       │    │    BACKEND     ││
│  │  (Nginx)         │    │  (Spring Boot) ││
│  │  :80             │    │  :8080         ││
│  │                  │───→│  Java 21       ││
│  │  Angular app     │    │  Maven         ││
│  └──────────────────┘    └────────────────┘│
│        ↓                        ↓           │
│    localhost:80         localhost:8080      │
│                                   ↓        │
│                            ┌──────────────┐│
│                            │  H2 Database ││
│                            │   File-based  ││
│                            │ /app/data/   ││
│                            └──────────────┘│
│                                   ↕        │
│                        Volume: expense-   │
│                        tracker-data       │
└─────────────────────────────────────────────┘
```

## Logs

Ver logs en tiempo real:

```bash
# Todos los servicios
docker-compose logs -f

# Solo backend
docker-compose logs -f backend

# Solo frontend
docker-compose logs -f frontend
```

## Rebuilding

Si cambias código:

```bash
# Reconstruir solo backend
docker-compose up --build backend

# Reconstruir solo frontend
docker-compose up --build frontend

# Reconstruir todo
docker-compose up --build
```

## Troubleshooting

### "Connection refused" en el frontend
- Espera 15-20 segundos para que el backend inicie (mira los logs con `docker-compose logs backend`)
- El health check del backend valida que esté listo antes de iniciar el frontend

### Base de datos vacía tras reiniciar
- Si eliminaste volúmenes: `docker-compose down -v` limpia todo
- Verifica: `docker volume ls` debe mostrar `test2_expense-tracker-data`

### Puerto 80 en uso
- Cambia en `docker-compose.yml`: `"80:80"` → `"8081:80"` (accede por http://localhost:8081)

## Variables de Entorno

Configuradas en `docker-compose.yml`:

```yaml
SPRING_DATASOURCE_URL: jdbc:h2:file:/app/data/expensedb
SPRING_JPA_HIBERNATE_DDL_AUTO: update
SPRING_H2_CONSOLE_ENABLED: true
```

Modifica `docker-compose.yml` si necesitas cambiar estos valores.

## Desarrollo Local (sin Docker)

Véase [../README.md](../README.md) para instrucciones de ejecución local con `npm start` y `mvn`.
