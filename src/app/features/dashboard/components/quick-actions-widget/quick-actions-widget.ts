import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { DialogService } from 'primeng/dynamicdialog';
import { ToastService } from '../../../../core/services/toast.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { IconName } from '../../../../shared/models/icon.model';
import { WidgetCard } from '../../../../shared/components/widget-card/widget-card';
import { openAddTaskDialog } from '../add-task-dialog/add-task-dialog';

type ActionId = 'home' | 'music' | 'task' | 'browser';

interface QuickAction {
  readonly id: ActionId;
  readonly label: string;
  readonly icon: IconName;
  readonly tone: 'blue' | 'violet' | 'teal' | 'indigo';
}

@Component({
  selector: 'app-quick-actions-widget',
  imports: [Icon, WidgetCard],
  template: `
    <app-widget-card heading="Actions rapides" icon="bolt">
      <ul class="actions">
        @for (action of actions; track action.id) {
          <li>
            <button type="button" class="action" [attr.data-tone]="action.tone" (click)="run(action.id)">
              <app-icon [name]="action.icon" style="--icon-size: 2.4rem" />
              <span>{{ action.label }}</span>
            </button>
          </li>
        }
      </ul>
    </app-widget-card>
  `,
  styles: `
    :host {
      display: block;
      height: 100%;
      min-width: 0;
    }
    .actions {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 0.9rem;
      height: 100%;
    }
    li {
      display: flex;
    }
    .action {
      display: flex;
      flex: 1;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.6rem;
      min-height: 7.5rem;
      padding: 0.75rem 0.5rem;
      border: 1px solid var(--hv-border);
      border-radius: var(--hv-radius-md);
      background: var(--hv-tile-blue);
      color: var(--hv-on-tile);
      font-weight: 600;
      text-align: center;
      line-height: 1.25;
      transition:
        transform var(--hv-duration) var(--hv-ease),
        filter var(--hv-duration) var(--hv-ease);
    }
    .action:hover {
      filter: brightness(1.12);
      transform: translateY(-2px);
    }
    .action:active {
      transform: scale(0.97);
    }
    .action[data-tone='violet'] {
      background: var(--hv-tile-violet);
    }
    .action[data-tone='teal'] {
      background: var(--hv-tile-teal);
    }
    .action[data-tone='indigo'] {
      background: var(--hv-tile-indigo);
    }
    @media (max-width: 720px) {
      .actions {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
  `,
})
export class QuickActionsWidget {
  private readonly dialogs = inject(DialogService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  protected readonly actions: readonly QuickAction[] = [
    { id: 'home', label: 'Contrôler ma maison', icon: 'home', tone: 'blue' },
    { id: 'music', label: 'Ma musique', icon: 'play', tone: 'violet' },
    { id: 'task', label: 'Ajouter une tâche', icon: 'list-check', tone: 'teal' },
    { id: 'browser', label: 'Ouvrir le navigateur', icon: 'globe', tone: 'indigo' },
  ];

  protected run(id: ActionId): void {
    switch (id) {
      case 'home':
        void this.router.navigateByUrl('/home');
        break;
      case 'task':
        openAddTaskDialog(this.dialogs);
        break;
      case 'music':
        this.toast.comingSoon('Ma musique');
        break;
      case 'browser':
        this.toast.comingSoon('Navigateur');
        break;
    }
  }
}
