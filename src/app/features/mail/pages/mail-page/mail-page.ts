import { Component, computed, effect, inject, input, linkedSignal } from '@angular/core';
import { MailService } from '../../../../core/services/mail.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { PageHeader } from '../../../../shared/components/page-header/page-header';

@Component({
  selector: 'app-mail-page',
  imports: [Icon, PageHeader],
  template: `
    <div class="hv-page">
      <app-page-header
        heading="Mails"
        [subtitle]="mailService.unreadCount() + ' non lu(s) · données fictives, aucun compte connecté'"
      />

      @if (mailService.mails().length > 0) {
        <div class="layout">
          <ul class="list hv-surface" aria-label="Boîte de réception">
            @for (mail of mailService.mails(); track mail.id) {
              <li>
                <button
                  type="button"
                  class="row"
                  [class.is-selected]="mail.id === selectedId()"
                  [attr.aria-current]="mail.id === selectedId() ? 'true' : null"
                  (click)="selectedId.set(mail.id)"
                >
                  <span class="dot" [class.dot--read]="!mail.unread" aria-hidden="true"></span>
                  <span class="row__text">
                    <span class="row__sender">
                      {{ mail.sender }}
                      @if (mail.unread) {
                        <span class="hv-visually-hidden">(non lu)</span>
                      }
                    </span>
                    <span class="row__subject">{{ mail.subject }}</span>
                  </span>
                  <span class="row__time">{{ mail.time }}</span>
                </button>
              </li>
            }
          </ul>

          @if (selected(); as mail) {
            <article class="reader hv-surface">
              <header>
                <h2>{{ mail.subject }}</h2>
                <p>De {{ mail.sender }} · {{ mail.time }}</p>
              </header>
              <p class="reader__body">{{ mail.body }}</p>
            </article>
          }
        </div>
      } @else {
        <div class="hv-empty hv-surface"><app-icon name="mail" /><p>Votre boîte de réception est vide.</p></div>
      }
    </div>
  `,
  styles: `
    .layout {
      display: grid;
      grid-template-columns: minmax(16rem, 24rem) minmax(0, 1fr);
      gap: 1.25rem;
      align-items: start;
    }
    .list {
      padding: 0.5rem;
    }
    .row {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      width: 100%;
      min-height: 3.75rem;
      padding: 0.5rem 0.75rem;
      border: 0;
      border-radius: var(--hv-radius-md);
      background: transparent;
      text-align: left;
      transition: background-color var(--hv-duration) var(--hv-ease);
    }
    .row:hover {
      background: var(--hv-surface-raised);
    }
    .row.is-selected {
      background: var(--hv-accent-soft);
    }
    .row__text {
      display: grid;
      flex: 1;
      min-width: 0;
    }
    .row__sender {
      font-weight: 600;
    }
    .row__subject,
    .row__time {
      color: var(--hv-text-muted);
      font-size: 0.85rem;
    }
    .row__subject {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .dot {
      flex: none;
      width: 0.8rem;
      height: 0.8rem;
      border-radius: 50%;
      background: var(--hv-event-work);
    }
    .dot--read {
      background: var(--hv-text-subtle);
      opacity: 0.6;
    }
    .reader {
      display: grid;
      gap: 1rem;
      padding: 1.5rem;
    }
    .reader h2 {
      font-family: var(--hv-font-display);
      font-size: 1.4rem;
    }
    .reader header p {
      color: var(--hv-text-muted);
    }
    .reader__body {
      white-space: pre-line;
      line-height: 1.6;
    }
    @media (max-width: 900px) {
      .layout {
        grid-template-columns: minmax(0, 1fr);
      }
    }
  `,
})
export class MailPage {
  protected readonly mailService = inject(MailService);

  /** Identifiant fourni par la query string (?id=…) lors d'un clic depuis le dashboard. */
  readonly id = input<string>();

  protected readonly selectedId = linkedSignal(() => this.id() ?? this.mailService.mails()[0]?.id);
  protected readonly selected = computed(() => this.mailService.mails().find((mail) => mail.id === this.selectedId()));

  constructor() {
    effect(() => {
      const mail = this.selected();
      if (mail?.unread) {
        this.mailService.markRead(mail.id);
      }
    });
  }
}
