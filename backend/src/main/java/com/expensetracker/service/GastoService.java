package com.expensetracker.service;

import com.expensetracker.dto.TimelineGastoDTO;
import com.expensetracker.dto.TimelinePeriodData;
import com.expensetracker.dto.TimelineRangoData;
import com.expensetracker.entity.Gasto;
import com.expensetracker.repository.GastoRepository;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.temporal.WeekFields;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class GastoService {

    private final GastoRepository gastoRepository;

    public GastoService(GastoRepository gastoRepository) {
        this.gastoRepository = gastoRepository;
    }

    public Gasto crearGasto(Gasto gasto) {
        return gastoRepository.save(gasto);
    }

    public List<Gasto> listarTodos() {
        return gastoRepository.findAll();
    }

    public Optional<Gasto> obtenerPorId(Long id) {
        return gastoRepository.findById(id);
    }

    public Gasto actualizarGasto(Long id, Gasto gastoActualizado) {
        return gastoRepository.findById(id)
                .map(gasto -> {
                    gasto.setDescripcion(gastoActualizado.getDescripcion());
                    gasto.setCantidad(gastoActualizado.getCantidad());
                    gasto.setCategoria(gastoActualizado.getCategoria());
                    gasto.setFecha(gastoActualizado.getFecha());
                    return gastoRepository.save(gasto);
                })
                .orElseThrow(() -> new RuntimeException("Gasto no encontrado con id: " + id));
    }

    public void eliminarGasto(Long id) {
        if (!gastoRepository.existsById(id)) {
            throw new RuntimeException("Gasto no encontrado con id: " + id);
        }
        gastoRepository.deleteById(id);
    }

    // Timeline methods
    public TimelinePeriodData obtenerGastosPorDia(LocalDate fecha) {
        List<Gasto> gastos = gastoRepository.findByFecha(fecha);
        BigDecimal total = gastos.stream()
                .map(Gasto::getCantidad)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        
        List<TimelineGastoDTO> dtos = convertToTimelineDTO(gastos);
        return new TimelinePeriodData(fecha.toString(), total, dtos);
    }

    public TimelinePeriodData obtenerGastosPorSemana(LocalDate fecha) {
        WeekFields weekFields = WeekFields.of(Locale.getDefault());
        int weekOfYear = fecha.get(weekFields.weekOfYear());
        int year = fecha.getYear();
        
        LocalDate startOfWeek = fecha.with(weekFields.weekOfYear(), weekOfYear)
                .with(weekFields.dayOfWeek(), 1);
        LocalDate endOfWeek = startOfWeek.plusDays(6);
        
        List<Gasto> gastos = gastoRepository.findByFechaBetween(startOfWeek, endOfWeek);
        BigDecimal total = gastos.stream()
                .map(Gasto::getCantidad)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        
        String periodo = "Semana " + weekOfYear + "/" + year + " (" + startOfWeek + " a " + endOfWeek + ")";
        List<TimelineGastoDTO> dtos = convertToTimelineDTO(gastos);
        return new TimelinePeriodData(periodo, total, dtos);
    }

    public TimelinePeriodData obtenerGastosPorMes(LocalDate fecha) {
        YearMonth yearMonth = YearMonth.from(fecha);
        LocalDate startOfMonth = yearMonth.atDay(1);
        LocalDate endOfMonth = yearMonth.atEndOfMonth();
        
        List<Gasto> gastos = gastoRepository.findByFechaBetween(startOfMonth, endOfMonth);
        BigDecimal total = gastos.stream()
                .map(Gasto::getCantidad)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        
        String periodo = yearMonth.toString();
        List<TimelineGastoDTO> dtos = convertToTimelineDTO(gastos);
        return new TimelinePeriodData(periodo, total, dtos);
    }

    private List<TimelineGastoDTO> convertToTimelineDTO(List<Gasto> gastos) {
        return gastos.stream()
                .map(g -> new TimelineGastoDTO(
                        g.getId(),
                        g.getDescripcion(),
                        g.getCantidad(),
                        g.getCategoria().name(),
                        g.getFecha().toString()
                ))
                .collect(Collectors.toList());
    }

    // Timeline Rango
    public TimelineRangoData obtenerGastosPorRango(LocalDate fechaInicio, LocalDate fechaFin) {
        if (fechaInicio.isAfter(fechaFin)) {
            LocalDate temp = fechaInicio;
            fechaInicio = fechaFin;
            fechaFin = temp;
        }

        List<Gasto> gastos = gastoRepository.findByFechaBetweenOrderByFechaAsc(fechaInicio, fechaFin);
        
        if (gastos.isEmpty()) {
            List<TimelineGastoDTO> dtos = convertToTimelineDTO(gastos);
            return new TimelineRangoData(
                    fechaInicio, fechaFin, 0,
                    BigDecimal.ZERO, BigDecimal.ZERO, BigDecimal.ZERO,
                    BigDecimal.ZERO, dtos
            );
        }

        BigDecimal total = gastos.stream()
                .map(Gasto::getCantidad)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal montoMaximo = gastos.stream()
                .map(Gasto::getCantidad)
                .max(BigDecimal::compareTo)
                .orElse(BigDecimal.ZERO);

        BigDecimal montoMinimo = gastos.stream()
                .map(Gasto::getCantidad)
                .min(BigDecimal::compareTo)
                .orElse(BigDecimal.ZERO);

        BigDecimal montoPromedio = total.divide(
                new BigDecimal(gastos.size()),
                2,
                java.math.RoundingMode.HALF_UP
        );

        List<TimelineGastoDTO> dtos = convertToTimelineDTO(gastos);
        return new TimelineRangoData(
                fechaInicio, fechaFin, gastos.size(),
                total, montoMaximo, montoMinimo,
                montoPromedio, dtos
        );
    }

}
