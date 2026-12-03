import { Component } from '@angular/core';
import { ToastModule } from 'primeng/toast';
import { ToastOptions } from '../../../core/services/toast.service';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-toaster',
  imports: [Icon, ToastModule],
  template: `
    <p-toast position="bottom-center" [breakpoints]="{ '720px': { width: '92vw', left: '4vw', right: '4vw' } }">
      <ng-template #message let-message let-closeFn="closeFn">
        <div class="toast" role="status">
          <span class="toast__text">{{ message?.detail }}</span>
          @if (actionOf(message?.data); as action) {
            <button type="button" class="toast__action" (click)="run(action, closeFn)">{{ action.actionLabel }}</button>
          }
          <button type="button" class="toast__close" aria-label="Fermer la notification" (click)="closeFn($event)">
            <app-icon name="x" style="--icon-size: 1.1rem" />
          </button>
        </div>
      </ng-template>
    </p-toast>
  `,
  styles: `
    .toast {
      display: flex;
      flex: 1;
      align-items: center;
      gap: 0.75rem;
      padding: 0.5rem 0.5rem 0.5rem 1rem;
    }
    .toast__text {
      flex: 1;
    }
    .toast__action {
      min-height: var(--hv-touch);
      padding: 0 0.9rem;
      border: 0;
      border-radius: var(--hv-radius-pill);
      background: transparent;
      color: var(--hv-accent);
      font-weight: 700;
    }
    .toast__action:hover,
    .toast__close:hover {
      background: var(--hv-surface-raised);
    }
    .toast__close {
      display: grid;
      place-items: center;
      width: var(--hv-touch);
      height: var(--hv-touch);
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: transparent;
      color: var(--hv-text-muted);
    }
  `,
})
export class Toaster {
  protected actionOf(data: unknown): ToastOptions | undefined {
    const options = data as ToastOptions | undefined;
    return options?.actionLabel ? options : undefined;
  }

  protected run(options: ToastOptions, close: (event?: Event) => void): void {
    options.onAction?.();
    close();
  }
}
