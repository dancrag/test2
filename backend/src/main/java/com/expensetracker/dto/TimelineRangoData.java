package com.expensetracker.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

public class TimelineRangoData {
    private LocalDate fechaInicio;
    private LocalDate fechaFin;
    private int cantidadGastos;
    private BigDecimal total;
    private BigDecimal montoMaximo;
    private BigDecimal montoMinimo;
    private BigDecimal montoPromedio;
    private List<TimelineGastoDTO> gastos;

    public TimelineRangoData() {}

    public TimelineRangoData(LocalDate fechaInicio, LocalDate fechaFin, int cantidadGastos,
                             BigDecimal total, BigDecimal montoMaximo, BigDecimal montoMinimo,
                             BigDecimal montoPromedio, List<TimelineGastoDTO> gastos) {
        this.fechaInicio = fechaInicio;
        this.fechaFin = fechaFin;
        this.cantidadGastos = cantidadGastos;
        this.total = total;
        this.montoMaximo = montoMaximo;
        this.montoMinimo = montoMinimo;
        this.montoPromedio = montoPromedio;
        this.gastos = gastos;
    }

    public LocalDate getFechaInicio() {
        return fechaInicio;
    }

    public void setFechaInicio(LocalDate fechaInicio) {
        this.fechaInicio = fechaInicio;
    }

    public LocalDate getFechaFin() {
        return fechaFin;
    }

    public void setFechaFin(LocalDate fechaFin) {
        this.fechaFin = fechaFin;
    }

    public int getCantidadGastos() {
        return cantidadGastos;
    }

    public void setCantidadGastos(int cantidadGastos) {
        this.cantidadGastos = cantidadGastos;
    }

    public BigDecimal getTotal() {
        return total;
    }

    public void setTotal(BigDecimal total) {
        this.total = total;
    }

    public BigDecimal getMontoMaximo() {
        return montoMaximo;
    }

    public void setMontoMaximo(BigDecimal montoMaximo) {
        this.montoMaximo = montoMaximo;
    }

    public BigDecimal getMontoMinimo() {
        return montoMinimo;
    }

    public void setMontoMinimo(BigDecimal montoMinimo) {
        this.montoMinimo = montoMinimo;
    }

    public BigDecimal getMontoPromedio() {
        return montoPromedio;
    }

    public void setMontoPromedio(BigDecimal montoPromedio) {
        this.montoPromedio = montoPromedio;
    }

    public List<TimelineGastoDTO> getGastos() {
        return gastos;
    }

    public void setGastos(List<TimelineGastoDTO> gastos) {
        this.gastos = gastos;
    }
}
