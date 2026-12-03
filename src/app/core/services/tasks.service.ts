import { computed, effect, inject, Service, signal } from '@angular/core';
import { TASKS_MOCK } from '../../mock-data/notes.mock';
import { isPerProfileStore, Task } from '../../shared/models/notes.model';
import { ProfileId } from '../../shared/models/profile.model';
import { createId, readStorage, writeStorage } from '../utils/storage';
import { ProfileService } from './profile.service';

const STORAGE_KEY = 'ha.tasks';

@Service()
export class TasksService {
  private readonly profile = inject(ProfileService);
  private readonly store = signal<Record<ProfileId, Task[]>>(
    readStorage(STORAGE_KEY, TASKS_MOCK, isPerProfileStore<Task>),
  );

  readonly tasks = computed(() => this.store()[this.profile.currentId()]);
  readonly remaining = computed(() => this.tasks().filter((task) => !task.done).length);

  constructor() {
    effect(() => writeStorage(STORAGE_KEY, this.store()));
  }

  add(title: string): void {
    this.updateCurrent((tasks) => [...tasks, { id: createId(), title, done: false }]);
  }

  toggle(id: string): void {
    this.updateCurrent((tasks) => tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  }

  remove(id: string): void {
    this.updateCurrent((tasks) => tasks.filter((task) => task.id !== id));
  }

  private updateCurrent(change: (tasks: Task[]) => Task[]): void {
    const id = this.profile.currentId();
    this.store.update((store) => ({ ...store, [id]: change(store[id]) }));
  }
}
