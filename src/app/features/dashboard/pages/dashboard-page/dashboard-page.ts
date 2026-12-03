import { Component } from '@angular/core';
import { DashboardHeader } from '../../components/dashboard-header/dashboard-header';
import { MailAgendaWidget } from '../../components/mail-agenda-widget/mail-agenda-widget';
import { NotesWidget } from '../../components/notes-widget/notes-widget';
import { QuickActionsWidget } from '../../components/quick-actions-widget/quick-actions-widget';
import { WeatherWidget } from '../../components/weather-widget/weather-widget';

@Component({
  selector: 'app-dashboard-page',
  imports: [DashboardHeader, MailAgendaWidget, NotesWidget, QuickActionsWidget, WeatherWidget],
  template: `
    <app-dashboard-header />
    <div class="grid">
      <app-weather-widget class="grid__weather" />
      <app-mail-agenda-widget class="grid__mail" />
      <app-notes-widget class="grid__notes" />
      <app-quick-actions-widget class="grid__actions" />
    </div>
  `,
  styles: `
    :host {
      display: block;
      padding-bottom: 1.5rem;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      gap: 1.25rem;
      padding: 0 2rem;
    }
    .grid__weather {
      grid-column: span 5;
    }
    .grid__mail {
      grid-column: span 7;
    }
    .grid__notes,
    .grid__actions {
      grid-column: span 6;
    }
    @media (max-width: 1100px) {
      .grid {
        padding: 0 1.25rem;
      }
      .grid__weather,
      .grid__mail,
      .grid__notes,
      .grid__actions {
        grid-column: 1 / -1;
      }
    }
    @media (max-width: 720px) {
      .grid {
        padding: 0 1rem;
        gap: 1rem;
      }
    }
  `,
})
export class DashboardPage {}
