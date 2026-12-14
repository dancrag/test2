import { Component, OnInit, ViewChild, ElementRef, Input, OnChanges, SimpleChanges, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, ChartConfiguration } from 'chart.js/auto';
import { TimelinePeriodData } from '../../services/gasto-timeline.service';

type PeriodoTipo = 'dia' | 'semana' | 'mes';

@Component({
  selector: 'app-gasto-timeline-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gasto-timeline-chart.component.html',
  styleUrls: ['./gasto-timeline-chart.component.css']
})
export class GastoTimelineChartComponent implements OnInit, OnChanges, OnDestroy {
  @Input() timelineData: TimelinePeriodData | null = null;
  @Input() periodo: PeriodoTipo = 'mes';
  @ViewChild('chartCanvas', { static: false }) chartCanvas!: ElementRef<HTMLCanvasElement>;

  private chart: Chart | null = null;

  private categoryColors: { [key: string]: string } = {
    'ALIMENTACION': '#FF6384',
    'TRANSPORTE': '#36A2EB',
    'ENTRETENIMIENTO': '#FFCE56',
    'OTRO': '#4BC0C0'
  };

  ngOnInit(): void {
    this.crearGrafico();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['timelineData'] || changes['periodo']) {
      if (this.chart) {
        this.actualizarGrafico();
      } else {
        setTimeout(() => this.crearGrafico(), 100);
      }
    }
  }

  private crearGrafico(): void {
    if (!this.chartCanvas || !this.timelineData) {
      return;
    }

    const config = this.prepararConfiguracionGrafico();
    this.chart = new Chart(this.chartCanvas.nativeElement, config);
  }

  private actualizarGrafico(): void {
    if (!this.chart || !this.timelineData) {
      return;
    }

    const config = this.prepararConfiguracionGrafico();
    this.chart.data = config.data;
    if (config.options) {
      this.chart.options = config.options;
    }
    this.chart.update('active');
  }

  private prepararConfiguracionGrafico(): ChartConfiguration {
    if (!this.timelineData || this.timelineData.gastos.length === 0) {
      return this.graficoVacio();
    }

    if (this.periodo === 'dia') {
      return this.graficoCategoriasBarras();
    } else if (this.periodo === 'semana') {
      return this.graficoSemanalLinea();
    } else {
      return this.graficoMensualBarras();
    }
  }

  private graficoCategoriasBarras(): ChartConfiguration {
    const gastosPorCategoria: { [key: string]: number } = {};
    const categorias: string[] = [];

    this.timelineData!.gastos.forEach(gasto => {
      if (!gastosPorCategoria[gasto.categoria]) {
        gastosPorCategoria[gasto.categoria] = 0;
        categorias.push(gasto.categoria);
      }
      gastosPorCategoria[gasto.categoria] += gasto.cantidad;
    });

    const labels = categorias.map(cat => this.obtenerEtiquetaCategoria(cat));
    const data = categorias.map(cat => gastosPorCategoria[cat]);
    const colors = categorias.map(cat => this.categoryColors[cat]);

    return {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Gasto por Categoría',
            data,
            backgroundColor: colors,
            borderColor: colors,
            borderWidth: 1,
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: true,
            position: 'top'
          },
          title: {
            display: true,
            text: 'Distribución de Gastos por Categoría'
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Monto ($)'
            }
          }
        }
      }
    };
  }

  private graficoSemanalLinea(): ChartConfiguration {
    const diasSemana = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    const gastosPorDia: { [key: string]: number } = {};

    diasSemana.forEach(dia => gastosPorDia[dia] = 0);

    this.timelineData!.gastos.forEach(gasto => {
      const fecha = new Date(gasto.fecha);
      const diaName = diasSemana[fecha.getDay()];
      gastosPorDia[diaName] += gasto.cantidad;
    });

    const data = diasSemana.map(dia => gastosPorDia[dia]);

    return {
      type: 'line',
      data: {
        labels: diasSemana,
        datasets: [
          {
            label: 'Gasto por Día de la Semana',
            data,
            borderColor: '#36A2EB',
            backgroundColor: 'rgba(54, 162, 235, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointRadius: 5,
            pointBackgroundColor: '#36A2EB',
            pointBorderColor: '#fff',
            pointBorderWidth: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: true,
            position: 'top'
          },
          title: {
            display: true,
            text: 'Gastos Semanales'
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Monto ($)'
            }
          }
        }
      }
    };
  }

  private graficoMensualBarras(): ChartConfiguration {
    const gastosPorDia: { [key: number]: number } = {};
    let maxDia = 1;

    this.timelineData!.gastos.forEach(gasto => {
      const fecha = new Date(gasto.fecha);
      const dia = fecha.getDate();
      if (!gastosPorDia[dia]) {
        gastosPorDia[dia] = 0;
      }
      gastosPorDia[dia] += gasto.cantidad;
      maxDia = Math.max(maxDia, dia);
    });

    const labels = Array.from({ length: maxDia }, (_, i) => (i + 1).toString());
    const data = labels.map(dia => gastosPorDia[parseInt(dia)] || 0);

    return {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Gasto por Día del Mes',
            data,
            backgroundColor: '#FF6384',
            borderColor: '#FF6384',
            borderWidth: 1,
            borderRadius: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: {
          legend: {
            display: true,
            position: 'top'
          },
          title: {
            display: true,
            text: 'Gastos Mensuales por Día'
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Monto ($)'
            }
          }
        }
      }
    };
  }

  private graficoVacio(): ChartConfiguration {
    return {
      type: 'bar',
      data: {
        labels: ['Sin Datos'],
        datasets: [
          {
            label: 'No hay datos',
            data: [0],
            backgroundColor: '#cccccc'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true
      }
    };
  }

  private obtenerEtiquetaCategoria(categoria: string): string {
    const labels: { [key: string]: string } = {
      'ALIMENTACION': 'Alimentación',
      'TRANSPORTE': 'Transporte',
      'ENTRETENIMIENTO': 'Entretenimiento',
      'OTRO': 'Otro'
    };
    return labels[categoria] || categoria;
  }

  ngOnDestroy(): void {
    if (this.chart) {
      this.chart.destroy();
    }
  }
}
