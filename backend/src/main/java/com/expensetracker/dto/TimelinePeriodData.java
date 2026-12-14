package com.expensetracker.dto;

import java.math.BigDecimal;
import java.util.List;

public class TimelinePeriodData {
    private String periodo;
    private BigDecimal total;
    private List<TimelineGastoDTO> gastos;

    public TimelinePeriodData(String periodo, BigDecimal total, List<TimelineGastoDTO> gastos) {
        this.periodo = periodo;
        this.total = total;
        this.gastos = gastos;
    }

    public String getPeriodo() {
        return periodo;
    }

    public void setPeriodo(String periodo) {
        this.periodo = periodo;
    }

    public BigDecimal getTotal() {
        return total;
    }

    public void setTotal(BigDecimal total) {
        this.total = total;
    }

    public List<TimelineGastoDTO> getGastos() {
        return gastos;
    }

    public void setGastos(List<TimelineGastoDTO> gastos) {
        this.gastos = gastos;
    }
}
