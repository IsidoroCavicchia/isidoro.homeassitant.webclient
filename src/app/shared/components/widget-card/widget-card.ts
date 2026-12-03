import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconName } from '../../models/icon.model';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-widget-card',
  imports: [Icon, RouterLink],
  template: `
    <section class="card hv-surface" [attr.aria-label]="heading()" [attr.data-accent]="accent()">
      <header class="card__head">
        <span class="card__badge" aria-hidden="true"><app-icon [name]="icon()" /></span>
        <h2 class="card__title">{{ heading() }}</h2>
        @if (linkTo(); as target) {
          <a class="hv-link" [routerLink]="target" [attr.aria-label]="linkLabel() + ' : ' + heading()">
            {{ linkLabel() }}
            <app-icon name="arrow-right" style="--icon-size: 1.1rem" />
          </a>
        }
      </header>
      <div class="card__body"><ng-content /></div>
    </section>
  `,
  styles: `
    :host {
      display: block;
      height: 100%;
      min-width: 0;
    }
    .card {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      height: 100%;
      padding: 1.25rem 1.5rem 1.5rem;
    }
    .card__head {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      min-height: var(--hv-touch);
    }
    .card__badge {
      color: var(--hv-event-work);
      display: inline-flex;
    }
    .card[data-accent='amber'] .card__badge {
      color: var(--hv-event-family);
    }
    .card__title {
      flex: 1;
      font-family: var(--hv-font-display);
      font-size: 1.25rem;
      font-weight: 600;
    }
    .card__body {
      flex: 1;
      min-height: 0;
    }
  `,
})
export class WidgetCard {
  readonly heading = input.required<string>();
  readonly icon = input.required<IconName>();
  readonly linkTo = input<string>();
  readonly linkLabel = input('Voir tout');
  readonly accent = input<'blue' | 'amber'>('blue');
}
