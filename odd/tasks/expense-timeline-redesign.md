# Expense Tracker - Rediseño Timeline con Rango de Fechas

Cambiar la visualización de línea de tiempo: de período específico a rango de fechas, con gastos como hitos en una cronología.

## Specs

**S1**: Backend - Nuevo endpoint de rango:
  - GET /api/gastos/timeline/rango?fechaInicio=YYYY-MM-DD&fechaFin=YYYY-MM-DD
  - Retorna lista de gastos en orden cronológico
  - Incluye metadatos: fecha min/max, total, cantidad de gastos

**S2**: Frontend - Selector de rango de fechas:
  - Dos inputs date: "Desde" y "Hasta" (like flight booking)
  - Selector "Hoy", "Esta semana", "Este mes" como atajos rápidos
  - Validación: fechaInicio <= fechaFin
  - Carga datos al cambiar fechas

**S3**: Visualización de hitos en cronograma:
  - Línea horizontal SVG/Canvas con escala temporal
  - Cada gasto = punto circular coloreado por categoría
  - Punto más grande si cantidad es mayor
  - Distribución proporcional en la línea según fecha
  - Conexión visual de punto a etiqueta

**S4**: Interactividad - Hover y Tooltip:
  - Tooltip al pasar mouse: descripción, cantidad, categoría, fecha
  - Destacar punto al hover (aumento de tamaño)
  - Mostrar línea vertical desde punto al tooltip
  - Animación suave de entrada

**S5**: Información y Estadísticas:
  - Mostrar período seleccionado y cantidad de gastos
  - Total acumulado en el rango
  - Gasto máximo, mínimo, promedio

## Tasks

| ID | Specs | Ruta | Commit |
|----|-------|------|--------|
| T1 | S1 | Backend - Endpoint GET /timeline/rango | - |
| T2 | S2 | Frontend - Selector rango de fechas y atajos | - |
| T3 | S3 | Frontend - Componente línea temporal con hitos | - |
| T4 | S4 | Frontend - Tooltips y animaciones hover | - |
| T5 | S5 | Frontend - Integración con estadísticas | - |

## Log

L1: Usuario solicita rediseño de timeline: cambiar período específico por rango de fechas, gastos como hitos en cronograma con hover tooltip.

L2: Creado plan con 5 tareas. Estrategia: endpoint backend con rango, componente timeline SVG con puntos animados, tooltips dinámicos.
