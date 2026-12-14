import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GastoListaComponent } from './components/gasto-lista/gasto-lista.component';
import { GastoTimelineComponent } from './components/gasto-timeline/gasto-timeline.component';
import { GastoTimelineChartComponent } from './components/gasto-timeline-chart/gasto-timeline-chart.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, GastoListaComponent, GastoTimelineComponent, GastoTimelineChartComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Expense Tracker';
  activeTab: 'gastos' | 'timeline' = 'gastos';

  cambiarTab(tab: 'gastos' | 'timeline'): void {
    this.activeTab = tab;
  }
}
