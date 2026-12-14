package com.expensetracker.controller;

import com.expensetracker.dto.TimelinePeriodData;
import com.expensetracker.dto.TimelineRangoData;
import com.expensetracker.entity.Gasto;
import com.expensetracker.service.GastoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/gastos")
public class GastoController {

    private final GastoService gastoService;

    public GastoController(GastoService gastoService) {
        this.gastoService = gastoService;
    }

    @PostMapping
    public ResponseEntity<Gasto> crearGasto(@RequestBody Gasto gasto) {
        try {
            if (gasto.getCantidad().signum() <= 0) {
                return ResponseEntity.badRequest().build();
            }
            Gasto gastoCreado = gastoService.crearGasto(gasto);
            return ResponseEntity.status(HttpStatus.CREATED).body(gastoCreado);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping
    public ResponseEntity<List<Gasto>> listarTodos() {
        List<Gasto> gastos = gastoService.listarTodos();
        return ResponseEntity.ok(gastos);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Gasto> obtenerPorId(@PathVariable Long id) {
        return gastoService.obtenerPorId(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Gasto> actualizarGasto(@PathVariable Long id, @RequestBody Gasto gasto) {
        try {
            if (gasto.getCantidad().signum() <= 0) {
                return ResponseEntity.badRequest().build();
            }
            Gasto gastoActualizado = gastoService.actualizarGasto(id, gasto);
            return ResponseEntity.ok(gastoActualizado);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarGasto(@PathVariable Long id) {
        try {
            gastoService.eliminarGasto(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Timeline endpoints
    @GetMapping("/timeline/dia")
    public ResponseEntity<TimelinePeriodData> obtenerGastosPorDia(@RequestParam LocalDate fecha) {
        try {
            TimelinePeriodData data = gastoService.obtenerGastosPorDia(fecha);
            return ResponseEntity.ok(data);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/timeline/semana")
    public ResponseEntity<TimelinePeriodData> obtenerGastosPorSemana(@RequestParam LocalDate fecha) {
        try {
            TimelinePeriodData data = gastoService.obtenerGastosPorSemana(fecha);
            return ResponseEntity.ok(data);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/timeline/mes")
    public ResponseEntity<TimelinePeriodData> obtenerGastosPorMes(@RequestParam LocalDate fecha) {
        try {
            TimelinePeriodData data = gastoService.obtenerGastosPorMes(fecha);
            return ResponseEntity.ok(data);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/timeline/rango")
    public ResponseEntity<TimelineRangoData> obtenerGastosPorRango(
            @RequestParam LocalDate fechaInicio,
            @RequestParam LocalDate fechaFin) {
        try {
            TimelineRangoData data = gastoService.obtenerGastosPorRango(fechaInicio, fechaFin);
            return ResponseEntity.ok(data);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

}
