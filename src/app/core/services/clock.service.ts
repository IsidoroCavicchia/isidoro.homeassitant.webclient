import { computed, DestroyRef, inject, Service, signal } from '@angular/core';
import { startOfDay, toDateKey } from '../utils/date';

@Service()
export class ClockService {
  private readonly _now = signal(new Date());

  readonly now = this._now.asReadonly();
  readonly today = computed(() => startOfDay(this._now()), {
    equal: (a, b) => a.getTime() === b.getTime(),
  });
  readonly todayKey = computed(() => toDateKey(this._now()));

  constructor() {
    const timer = setInterval(() => this._now.set(new Date()), 15_000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }
}
