import { DOCUMENT } from '@angular/common';
import { effect, inject, Service, signal } from '@angular/core';
import { readStorage, writeStorage } from '../utils/storage';

export interface UiPreferences {
  readonly use24h: boolean;
  readonly showPanorama: boolean;
  readonly reduceMotion: boolean;
}

const STORAGE_KEY = 'ha.preferences';
const DEFAULTS: UiPreferences = { use24h: true, showPanorama: true, reduceMotion: false };

function isPreferences(value: unknown): value is UiPreferences {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate['use24h'] === 'boolean' &&
    typeof candidate['showPanorama'] === 'boolean' &&
    typeof candidate['reduceMotion'] === 'boolean'
  );
}

@Service()
export class PreferencesService {
  private readonly document = inject(DOCUMENT);
  private readonly _prefs = signal<UiPreferences>(readStorage(STORAGE_KEY, DEFAULTS, isPreferences));

  readonly prefs = this._prefs.asReadonly();

  constructor() {
    effect(() => {
      const prefs = this._prefs();
      writeStorage(STORAGE_KEY, prefs);
      const root = this.document.documentElement;
      if (prefs.reduceMotion) {
        root.dataset['motion'] = 'reduced';
      } else {
        delete root.dataset['motion'];
      }
    });
  }

  update<K extends keyof UiPreferences>(key: K, value: UiPreferences[K]): void {
    this._prefs.update((prefs) => ({ ...prefs, [key]: value }));
  }
}
