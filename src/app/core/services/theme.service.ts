import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Service, signal } from '@angular/core';
import { readStorage, writeStorage } from '../utils/storage';

export type ThemeName = 'dark' | 'light';

const STORAGE_KEY = 'ha.theme';

function isThemeName(value: unknown): value is ThemeName {
  return value === 'dark' || value === 'light';
}

@Service()
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly _theme = signal<ThemeName>(readStorage(STORAGE_KEY, 'dark', isThemeName));

  readonly theme = this._theme.asReadonly();
  readonly isDark = computed(() => this._theme() === 'dark');

  constructor() {
    effect(() => {
      const theme = this._theme();
      this.document.documentElement.dataset['theme'] = theme;
      writeStorage(STORAGE_KEY, theme);
    });
  }

  set(theme: ThemeName): void {
    this._theme.set(theme);
  }

  toggle(): void {
    this._theme.update((theme) => (theme === 'dark' ? 'light' : 'dark'));
  }
}
