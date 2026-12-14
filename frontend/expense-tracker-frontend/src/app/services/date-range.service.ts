import { Injectable } from '@angular/core';

export interface DateRange {
  start: Date;
  end: Date;
}

@Injectable({
  providedIn: 'root'
})
export class DateRangeService {

  constructor() { }

  obtenerHoy(): DateRange {
    const hoy = new Date();
    return {
      start: new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()),
      end: new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate())
    };
  }

  obtenerEstaSemana(): DateRange {
    const hoy = new Date();
    const diaSemana = hoy.getDay();
    const primerDiaSemana = new Date(hoy);
    primerDiaSemana.setDate(hoy.getDate() - diaSemana + 1); // Lunes
    
    const ultimoDiaSemana = new Date(primerDiaSemana);
    ultimoDiaSemana.setDate(primerDiaSemana.getDate() + 6); // Domingo

    return {
      start: primerDiaSemana,
      end: ultimoDiaSemana
    };
  }

  obtenerEsteMes(): DateRange {
    const hoy = new Date();
    const primerDia = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
    const ultimoDia = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0);

    return {
      start: primerDia,
      end: ultimoDia
    };
  }

  obtenerUltimos30Dias(): DateRange {
    const hoy = new Date();
    const hace30Dias = new Date(hoy);
    hace30Dias.setDate(hoy.getDate() - 30);

    return {
      start: hace30Dias,
      end: hoy
    };
  }

  obtenerUltimos90Dias(): DateRange {
    const hoy = new Date();
    const hace90Dias = new Date(hoy);
    hace90Dias.setDate(hoy.getDate() - 90);

    return {
      start: hace90Dias,
      end: hoy
    };
  }

  formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  formatDateDisplay(date: Date): string {
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
