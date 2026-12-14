import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GastoTimelineService } from '../../services/gasto-timeline.service';
import { DateRangeService, DateRange } from '../../services/date-range.service';
import { TimelineHitosComponent } from '../timeline-hitos/timeline-hitos.component';

@Component({
  selector: 'app-gasto-timeline',
  standalone: true,
  imports: [CommonModule, FormsModule, TimelineHitosComponent],
  templateUrl: './gasto-timeline.component.html',
  styleUrls: ['./gasto-timeline.component.css']
})
export class GastoTimelineComponent implements OnInit {
  fechaInicio: string = '';
  fechaFin: string = '';
  
  timelineData: any = null;
  cargando = false;
  error: string | null = null;

  atajos = [
    { label: 'Hoy', value: 'hoy' },
    { label: 'Esta semana', value: 'semana' },
    { label: 'Este mes', value: 'mes' },
    { label: 'Últimos 30 días', value: '30dias' },
    { label: 'Últimos 90 días', value: '90dias' }
  ];

  constructor(
    private timelineService: GastoTimelineService,
    private dateRangeService: DateRangeService
  ) {}

  ngOnInit(): void {
    this.inicializarRangoHoy();
  }

  inicializarRangoHoy(): void {
    const hoy = this.dateRangeService.obtenerHoy();
    this.fechaInicio = this.dateRangeService.formatDate(hoy.start);
    this.fechaFin = this.dateRangeService.formatDate(hoy.end);
    this.cargarDatos();
  }

  aplicarAtajo(atajoValue: string): void {
    let rango: DateRange;

    switch (atajoValue) {
      case 'hoy':
        rango = this.dateRangeService.obtenerHoy();
        break;
      case 'semana':
        rango = this.dateRangeService.obtenerEstaSemana();
        break;
      case 'mes':
        rango = this.dateRangeService.obtenerEsteMes();
        break;
      case '30dias':
        rango = this.dateRangeService.obtenerUltimos30Dias();
        break;
      case '90dias':
        rango = this.dateRangeService.obtenerUltimos90Dias();
        break;
      default:
        return;
    }

    this.fechaInicio = this.dateRangeService.formatDate(rango.start);
    this.fechaFin = this.dateRangeService.formatDate(rango.end);
    this.cargarDatos();
  }

  cambiarFechaInicio(valor: string): void {
    this.fechaInicio = valor;
    this.validarYCargar();
  }

  onFechaInicioChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.cambiarFechaInicio(input.value);
  }

  cambiarFechaFin(valor: string): void {
    this.fechaFin = valor;
    this.validarYCargar();
  }

  onFechaFinChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.cambiarFechaFin(input.value);
  }

  private validarYCargar(): void {
    if (!this.fechaInicio || !this.fechaFin) {
      return;
    }

    const inicio = new Date(this.fechaInicio);
    const fin = new Date(this.fechaFin);

    if (inicio > fin) {
      this.error = 'La fecha de inicio no puede ser mayor que la de fin.';
      return;
    }

    this.error = null;
    this.cargarDatos();
  }

  private cargarDatos(): void {
    if (!this.fechaInicio || !this.fechaFin) {
      return;
    }

    this.cargando = true;
    this.error = null;

    this.timelineService.obtenerGastosPorRango(
      new Date(this.fechaInicio),
      new Date(this.fechaFin)
    ).subscribe({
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
