import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface TimelineGastoDTO {
  id: number;
  descripcion: string;
  cantidad: number;
  categoria: string;
  fecha: string;
}

export interface TimelinePeriodData {
  periodo: string;
  total: number;
  gastos: TimelineGastoDTO[];
}

export interface TimelineRangoData {
  fechaInicio: string;
  fechaFin: string;
  cantidadGastos: number;
  total: number;
  montoMaximo: number;
  montoMinimo: number;
  montoPromedio: number;
  gastos: TimelineGastoDTO[];
}

export interface TimelineChartData {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    backgroundColor: string | string[];
  }[];
  totals: number[];
  maxValue: number;
}

@Injectable({
  providedIn: 'root'
})
export class GastoTimelineService {
  private apiUrl = 'http://localhost:8080/api/gastos/timeline';

  private categoryColors: { [key: string]: string } = {
    'ALIMENTACION': '#FF6384',
    'TRANSPORTE': '#36A2EB',
    'ENTRETENIMIENTO': '#FFCE56',
    'OTRO': '#4BC0C0'
  };

  constructor(private http: HttpClient) { }

  obtenerGastosPorDia(fecha: Date): Observable<TimelinePeriodData> {
    const dateStr = this.formatDate(fecha);
    return this.http.get<TimelinePeriodData>(`${this.apiUrl}/dia?fecha=${dateStr}`);
  }

  obtenerGastosPorSemana(fecha: Date): Observable<TimelinePeriodData> {
    const dateStr = this.formatDate(fecha);
    return this.http.get<TimelinePeriodData>(`${this.apiUrl}/semana?fecha=${dateStr}`);
  }

  obtenerGastosPorMes(fecha: Date): Observable<TimelinePeriodData> {
    const dateStr = this.formatDate(fecha);
    return this.http.get<TimelinePeriodData>(`${this.apiUrl}/mes?fecha=${dateStr}`);
  }

  prepararDatosGrafico(periodData: TimelinePeriodData, periodo: 'dia' | 'semana' | 'mes'): TimelineChartData {
    if (periodData.gastos.length === 0) {
      return {
        labels: ['Sin datos'],
        datasets: [{ label: 'Total', data: [0], backgroundColor: '#cccccc' }],
        totals: [0],
        maxValue: 0
      };
    }

    if (periodo === 'dia') {
      return this.prepararGraficoHorario(periodData);
    } else if (periodo === 'semana') {
      return this.prepararGraficoSemanal(periodData);
    } else {
      return this.prepararGraficoMensual(periodData);
    }
  }

  private prepararGraficoHorario(periodData: TimelinePeriodData): TimelineChartData {
    const gastosPorCategoria: { [key: string]: number } = {};

    periodData.gastos.forEach(gasto => {
      if (!gastosPorCategoria[gasto.categoria]) {
        gastosPorCategoria[gasto.categoria] = 0;
      }
      gastosPorCategoria[gasto.categoria] += gasto.cantidad;
    });

    const labels = Object.keys(gastosPorCategoria);
    const data = Object.values(gastosPorCategoria);
    const maxValue = Math.max(...data);

    return {
      labels,
      datasets: [
        {
          label: 'Gastos por Categoría',
          data,
          backgroundColor: labels.map(cat => this.categoryColors[cat] || '#999999')
        }
      ],
      totals: data,
      maxValue
    };
  }

  private prepararGraficoSemanal(periodData: TimelinePeriodData): TimelineChartData {
    const diasSemana = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    const gastosPorDia: { [key: string]: number } = {};

    // Inicializar todos los días
    diasSemana.forEach(dia => gastosPorDia[dia] = 0);

    // Agrupar gastos por día
    periodData.gastos.forEach(gasto => {
      const fecha = new Date(gasto.fecha);
      const diaName = diasSemana[fecha.getDay()];
      gastosPorDia[diaName] += gasto.cantidad;
    });

    const data = diasSemana.map(dia => gastosPorDia[dia]);
    const maxValue = Math.max(...data);

    return {
      labels: diasSemana,
      datasets: [
        {
          label: 'Gasto por Día',
          data,
          backgroundColor: '#36A2EB'
        }
      ],
      totals: data,
      maxValue
    };
  }

  private prepararGraficoMensual(periodData: TimelinePeriodData): TimelineChartData {
    const gastosPorDia: { [key: number]: number } = {};
    let maxDia = 1;

    periodData.gastos.forEach(gasto => {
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
    const maxValue = Math.max(...data);

    return {
      labels,
      datasets: [
        {
          label: 'Gasto por Día',
          data,
          backgroundColor: '#FF6384'
        }
      ],
      totals: data,
      maxValue
    };
  }

  obtenerColorCategoria(categoria: string): string {
    return this.categoryColors[categoria] || '#999999';
  }

  obtenerGastosPorRango(fechaInicio: Date, fechaFin: Date): Observable<TimelineRangoData> {
    const dateStrInicio = this.formatDate(fechaInicio);
    const dateStrFin = this.formatDate(fechaFin);
    return this.http.get<TimelineRangoData>(`http://localhost:8080/api/gastos/timeline/rango?fechaInicio=${dateStrInicio}&fechaFin=${dateStrFin}`);
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }
}
