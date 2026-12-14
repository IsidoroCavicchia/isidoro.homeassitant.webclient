import { Component, DOCUMENT, inject, OnInit, signal } from '@angular/core';
import { AuthCallbackMessage, AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-callback-page',
  template: `
    @if (error()) {
      <p role="alert">Échec de la connexion : {{ error() }}</p>
      <button type="button" (click)="retry()">Réessayer</button>
    } @else {
      <p role="status">Connexion en cours…</p>
    }
  `,
})
export class CallbackPage implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly view = inject(DOCUMENT).defaultView!;

  protected readonly error = signal<string | null>(null);

  async ngOnInit(): Promise<void> {
    const params = new URLSearchParams(this.view.location.search);

    // Dans l'iframe de renouvellement silencieux : on transmet le résultat à la fenêtre parente.
    if (this.view.parent !== this.view) {
      const message: AuthCallbackMessage = {
        type: 'isidoro-auth-callback',
        code: params.get('code'),
        state: params.get('state'),
        error: params.get('error'),
      };
      this.view.parent.postMessage(message, this.view.location.origin);
      return;
    }

    try {
      await this.auth.completeLogin(params);
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'Erreur inconnue');
    }
  }

  protected retry(): void {
    void this.auth.login('/');
  }
}
