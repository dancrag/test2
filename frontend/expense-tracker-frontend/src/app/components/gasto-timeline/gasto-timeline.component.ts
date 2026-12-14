import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GastoTimelineService, TimelinePeriodData } from '../../services/gasto-timeline.service';

type PeriodoTipo = 'dia' | 'semana' | 'mes';

@Component({
  selector: 'app-gasto-timeline',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './gasto-timeline.component.html',
  styleUrls: ['./gasto-timeline.component.css']
})
export class GastoTimelineComponent implements OnInit {
  periodo: PeriodoTipo = 'mes';
  fechaSeleccionada: string = new Date().toISOString().split('T')[0];
  
  timelineData: TimelinePeriodData | null = null;
  cargando = false;
  error: string | null = null;

  periodos = [
    { value: 'dia' as PeriodoTipo, label: 'Día' },
    { value: 'semana' as PeriodoTipo, label: 'Semana' },
    { value: 'mes' as PeriodoTipo, label: 'Mes' }
  ];

  constructor(private timelineService: GastoTimelineService) {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  cambiarPeriodo(nuevoPeriodo: PeriodoTipo): void {
    this.periodo = nuevoPeriodo;
    this.cargarDatos();
  }

  cambiarFecha(nuevaFecha: string): void {
    this.fechaSeleccionada = nuevaFecha;
    this.cargarDatos();
  }

  onFechaChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.cambiarFecha(input.value);
  }

  cargarDatos(): void {
    this.cargando = true;
    this.error = null;
    const fecha = new Date(this.fechaSeleccionada);

    let observable;
    if (this.periodo === 'dia') {
      observable = this.timelineService.obtenerGastosPorDia(fecha);
    } else if (this.periodo === 'semana') {
      observable = this.timelineService.obtenerGastosPorSemana(fecha);
    } else {
      observable = this.timelineService.obtenerGastosPorMes(fecha);
    }

    observable.subscribe({
      next: (data) => {
        this.timelineData = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar timeline:', err);
        this.error = 'No se pudieron cargar los datos de la línea de tiempo.';
        this.cargando = false;
      }
    });
  }

  obtenerAlturaBarra(cantidad: number): string {
    if (!this.timelineData || this.timelineData.gastos.length === 0) {
      return '0';
    }
    const maximo = Math.max(...this.timelineData.gastos.map(g => g.cantidad));
    if (maximo === 0) return '0';
    const porcentaje = (cantidad / maximo) * 100;
    return porcentaje.toFixed(2);
  }

  obtenerColorCategoria(categoria: string): string {
    const colors: { [key: string]: string } = {
      'ALIMENTACION': '#FF6384',
      'TRANSPORTE': '#36A2EB',
      'ENTRETENIMIENTO': '#FFCE56',
      'OTRO': '#4BC0C0'
    };
    return colors[categoria] || '#999999';
  }

  obtenerEtiquetaCategoria(categoria: string): string {
    const labels: { [key: string]: string } = {
      'ALIMENTACION': 'Alimentación',
      'TRANSPORTE': 'Transporte',
      'ENTRETENIMIENTO': 'Entretenimiento',
      'OTRO': 'Otro'
    };
    return labels[categoria] || categoria;
  }
}
