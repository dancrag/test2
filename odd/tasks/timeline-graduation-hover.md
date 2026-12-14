# Timeline Graduation & Hover Fix

Mejorar el componente de línea temporal: agregar graduación de escala y arreglar el bug de desplazamiento en hover.

## Specs

S1. **Graduación de escala:** La línea temporal debe mostrar marcas de graduación (ticks) y etiquetas de fecha distribuidas equitativamente según el rango especificado (inicio y fin).

S2. **Intervalo automático:** El componente calcula automáticamente intervalos inteligentes (7, 10, 15, 30 días según el rango total) para las marcas.

S3. **Bug de hover:** Cuando se pasa el mouse sobre un punto en la línea temporal, éste NO debe desplazarse de su posición original; solo debe cambiar visualmente de tamaño.

S4. **Tooltip posicionado:** El tooltip debe seguir siendo funcional y mostrarse sin que el punto cambie de posición.

## Tasks

- T1: Arreglar hover bug eliminando transform y usando cambio de radio (S3) ✅
- T2: Implementar lógica de cálculo de ticks y etiquetas (S1, S2) ✅
- T3: Renderizar ticks en el SVG (S1, S2) ✅
- T4: Verificar tooltip y hover funcionan correctamente (S3, S4)

## Log

L1: Usuario solicita: "modificar la línea temporal en frontend para que esté graduada de acuerdo con el rango especificado. Además de arreglar que los puntos en la línea temporal presentan un bug, cuando se pasa el mouse por encima del punto, éste se desplaza hacia un costado"

L2: Cambios implementados:
- Eliminado `transform: scale(1.3)` que causaba desplazamiento
- CSS transición cambiada a solo `r` y `filter`
- Agregada interfaz `TimelineGraduacion` para almacenar ticks
- Implementado `calcularGraduaciones()` que genera marcas inteligentes
- Implementado `determinarIntervalo()` que calcula intervalos automáticos (1-30 días)
- Renderizadas líneas de tick y etiquetas en SVG
- Compilación exitosa sin errores
