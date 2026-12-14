package com.expensetracker.service;

import com.expensetracker.entity.Gasto;
import com.expensetracker.repository.GastoRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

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

}
