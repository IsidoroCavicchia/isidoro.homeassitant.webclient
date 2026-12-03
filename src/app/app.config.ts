import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import {
  ApplicationConfig,
  inject,
  LOCALE_ID,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { MessageService } from 'primeng/api';
import { providePrimeNG } from 'primeng/config';
import { DialogService } from 'primeng/dynamicdialog';
import { routes } from './app.routes';
import { PreferencesService } from './core/services/preferences.service';
import { ThemeService } from './core/services/theme.service';
import { HomePreset } from './core/theme/home-preset';
import { PRIMENG_LICENSE } from './core/theme/primeng-license';

registerLocaleData(localeFr);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    { provide: LOCALE_ID, useValue: 'fr' },
    providePrimeNG({
      license: PRIMENG_LICENSE || undefined,
      ripple: false,
      theme: {
        preset: HomePreset,
        options: { darkModeSelector: ':root[data-theme="dark"]', cssLayer: false },
      },
    }),
    MessageService,
    DialogService,
    provideAppInitializer(() => {
      inject(ThemeService);
      inject(PreferencesService);
    }),
  ],
};
