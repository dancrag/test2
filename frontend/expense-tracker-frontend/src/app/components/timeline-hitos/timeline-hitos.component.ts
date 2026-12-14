import { Component, Input, OnChanges, SimpleChanges, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface TimelineHito {
  id: number;
  descripcion: string;
  cantidad: number;
  categoria: string;
  fecha: string;
  fechaDate: Date;
  x: number; // posición en %
  size: number; // tamaño relativo basado en cantidad
  color: string;
}

@Component({
  selector: 'app-timeline-hitos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './timeline-hitos.component.html',
  styleUrls: ['./timeline-hitos.component.css']
})
export class TimelineHitosComponent implements OnChanges, AfterViewInit {
  @Input() gastos: any[] = [];
  @Input() fechaInicio: string = '';
  @Input() fechaFin: string = '';
  @ViewChild('svgCanvas') svgCanvas!: ElementRef<SVGSVGElement>;

  hitos: TimelineHito[] = [];
  hitoSeleccionado: TimelineHito | null = null;
  tooltipHito: TimelineHito | null = null;
  tooltipX: number = 0;
  tooltipY: number = 0;

  private categoryColors: { [key: string]: string } = {
    'ALIMENTACION': '#FF6384',
    'TRANSPORTE': '#36A2EB',
    'ENTRETENIMIENTO': '#FFCE56',
    'OTRO': '#4BC0C0'
  };

  ngAfterViewInit(): void {
    this.calcularHitos();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['gastos'] || changes['fechaInicio'] || changes['fechaFin']) {
      this.calcularHitos();
    }
  }

  private calcularHitos(): void {
    if (!this.gastos || this.gastos.length === 0) {
      this.hitos = [];
      return;
    }

    const inicio = new Date(this.fechaInicio);
    const fin = new Date(this.fechaFin);
    const totalDias = Math.max(1, (fin.getTime() - inicio.getTime()) / (1000 * 60 * 60 * 24));

    // Encontrar monto máximo para escalar
    const montoMaximo = Math.max(...this.gastos.map(g => g.cantidad));

    this.hitos = this.gastos.map(gasto => {
      const fechaDate = new Date(gasto.fecha);
      const diasTranscurridos = (fechaDate.getTime() - inicio.getTime()) / (1000 * 60 * 60 * 24);
      const x = Math.max(0, Math.min(100, (diasTranscurridos / totalDias) * 100));

      // Escalar tamaño entre 10 y 40px basado en cantidad
      const size = 10 + (gasto.cantidad / montoMaximo) * 30;

      return {
        id: gasto.id,
        descripcion: gasto.descripcion,
        cantidad: gasto.cantidad,
        categoria: gasto.categoria,
        fecha: gasto.fecha,
        fechaDate,
        x,
        size,
        color: this.categoryColors[gasto.categoria] || '#999999'
      };
    });
  }

  mostrarTooltip(hito: TimelineHito, event: MouseEvent): void {
    this.tooltipHito = hito;
    const rect = (event.target as SVGCircleElement).getBoundingClientRect();
    this.tooltipX = rect.left - 100;
    this.tooltipY = rect.top - 100;
  }

  ocultarTooltip(): void {
    this.tooltipHito = null;
  }

  seleccionarHito(hito: TimelineHito): void {
    this.hitoSeleccionado = this.hitoSeleccionado?.id === hito.id ? null : hito;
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
