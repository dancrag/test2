# Expense Tracker - Timeline Visual de Gastos

Agregar línea de tiempo visual (timeline) al frontend que permite ver gráficamente los gastos con filtrado por período (día, semana, mes).

## Specs

**S1**: Crear componente GastoTimelineComponent que:
  - Muestre gastos agrupados visualmente en timeline
  - Permita seleccionar período: Día, Semana, Mes
  - Renderice barras/segmentos con altura proporcional al monto
  - Incluya label con descripción, cantidad y categoría

**S2**: Crear servicio GastoTimelineService que:
  - Agrupe gastos por período (día/semana/mes)
  - Calcule totales por período
  - Determine valor máximo para escala visual
  - Retorne datos estructurados para renderizado

**S3**: Visualización interactiva:
  - Selector de período (dropdown o botones)
  - Gráfica de barras con Chart.js o CSS puro
  - Colores por categoría
  - Tooltips con detalles al pasar mouse
  - Responsive para mobile

**S4**: Filtros avanzados:
  - Selector de rango de fechas (opcional)
  - Filtro por categoría en timeline
  - Estadísticas: promedio, máximo, mínimo por período

**S5**: Integración:
  - Agregar tab/sección de Timeline a la interfaz principal
  - Sincronizar datos con lista de gastos
  - Actualizar timeline cuando se crea/edita/elimina un gasto

## Tasks

| ID | Specs | Ruta | Commit |
|----|-------|------|--------|
| T1 | S1,S2,S3 | Backend - Endpoints de filtrado por período | DTOs TimelinePeriodData/TimelineGastoDTO, GastoService con métodos timeline, GastoController con 3 endpoints |
| T2 | S2 | Frontend - Servicio GastoTimelineService | GastoTimelineService: obtenerGastosPorDia/Semana/Mes, prepararDatosGrafico, Chart.js config |
| T3 | S1,S3 | Frontend - Componente GastoTimelineComponent | Selector período (Día/Semana/Mes), selector fecha, visualización de barras con animaciones, resumen por categoría |
| T4 | S3,S4 | Frontend - Visualización con Chart.js | GastoTimelineChartComponent con Chart.js: gráfico barras (día/mes), línea (semana), responsivo |
| T5 | S5 | Frontend - Integración en app.component | Tabs navegables entre "Mis Gastos" y "Línea de Tiempo", integración de componentes |

## Log

L1: Usuario solicita línea de tiempo visual para gastos con filtrado por día/semana/mes.

L2: Creado plan con 5 tareas. Estrategia: servicio de filtrado backend + componente timeline + Chart.js para visualización.

L3: T1-T5 completadas. Backend con 3 endpoints nuevos: /api/gastos/timeline/{dia|semana|mes}?fecha=YYYY-MM-DD. Frontend con 2 componentes visualización (barras CSS + Chart.js). App integrada con tabs. Compilación exitosa: backend JAR listo, frontend dist generado.

Risk: none — Cambios de UI, sin mutación de datos base, Chart.js instalado sin dependencias conflictivas.
