import { inject, Service } from '@angular/core';
import { MessageService } from 'primeng/api';

export interface ToastOptions {
  readonly actionLabel?: string;
  readonly onAction?: () => void;
}

@Service()
export class ToastService {
  private readonly messages = inject(MessageService);

  show(message: string, options: ToastOptions = {}): void {
    this.messages.add({ severity: 'secondary', detail: message, life: 5000, data: options });
  }

  comingSoon(feature: string): void {
    this.show(`${feature} : fonction bientôt disponible`);
  }
}
