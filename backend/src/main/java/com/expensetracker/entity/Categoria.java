package com.expensetracker.entity;

public enum Categoria {
    ALIMENTACION("Alimentación"),
    TRANSPORTE("Transporte"),
    ENTRETENIMIENTO("Entretenimiento"),
    OTRO("Otro");

    private final String label;

    Categoria(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
