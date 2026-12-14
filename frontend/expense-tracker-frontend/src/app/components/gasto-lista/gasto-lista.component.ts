import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GastoService, Gasto } from '../../services/gasto.service';
import { GastoFormularioComponent } from '../gasto-formulario/gasto-formulario.component';

@Component({
  selector: 'app-gasto-lista',
  standalone: true,
  imports: [CommonModule, GastoFormularioComponent],
  templateUrl: './gasto-lista.component.html',
  styleUrls: ['./gasto-lista.component.css']
})
export class GastoListaComponent implements OnInit {
  gastos: Gasto[] = [];
  gastoEdicion: Gasto | null = null;
  cargando = false;
  error: string | null = null;

  constructor(private gastoService: GastoService) {}

  ngOnInit(): void {
    this.cargarGastos();
  }

  cargarGastos(): void {
    this.cargando = true;
    this.error = null;
    this.gastoService.listarTodos().subscribe({
      next: (gastos) => {
        this.gastos = gastos;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar gastos:', err);
        this.error = 'No se pudieron cargar los gastos. Verifica que el servidor esté disponible.';
        this.cargando = false;
      }
    });
  }

  guardarGasto(gasto: Gasto): void {
    if (gasto.id) {
      this.gastoService.actualizarGasto(gasto.id, gasto).subscribe({
        next: () => {
          this.gastoEdicion = null;
          this.cargarGastos();
        },
        error: (err) => {
          console.error('Error al actualizar gasto:', err);
          this.error = 'Error al actualizar el gasto.';
        }
      });
    } else {
      this.gastoService.crearGasto(gasto).subscribe({
        next: () => {
          this.cargarGastos();
        },
        error: (err) => {
          console.error('Error al crear gasto:', err);
          this.error = 'Error al crear el gasto.';
        }
      });
    }
  }

  editarGasto(gasto: Gasto): void {
    this.gastoEdicion = { ...gasto };
  }

  cancelarEdicion(): void {
    this.gastoEdicion = null;
  }

  eliminarGasto(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar este gasto?')) {
      this.gastoService.eliminarGasto(id).subscribe({
        next: () => {
          this.cargarGastos();
        },
        error: (err) => {
          console.error('Error al eliminar gasto:', err);
          this.error = 'Error al eliminar el gasto.';
        }
      });
    }
  }

  obtenerTotal(): number {
    return this.gastos.reduce((total, gasto) => total + gasto.cantidad, 0);
  }

  obtenerCategoriaLabel(categoria: string): string {
    const labels: { [key: string]: string } = {
      'ALIMENTACION': 'Alimentación',
      'TRANSPORTE': 'Transporte',
      'ENTRETENIMIENTO': 'Entretenimiento',
      'OTRO': 'Otro'
    };
    return labels[categoria] || categoria;
  }
}
