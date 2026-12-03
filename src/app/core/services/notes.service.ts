import { computed, effect, inject, Service, signal } from '@angular/core';
import { NOTES_MOCK } from '../../mock-data/notes.mock';
import { isPerProfileStore, Note, NoteDraft } from '../../shared/models/notes.model';
import { ProfileId } from '../../shared/models/profile.model';
import { createId, readStorage, writeStorage } from '../utils/storage';
import { ProfileService } from './profile.service';

const STORAGE_KEY = 'ha.notes';

@Service()
export class NotesService {
  private readonly profile = inject(ProfileService);
  private readonly store = signal<Record<ProfileId, Note[]>>(
    readStorage(STORAGE_KEY, NOTES_MOCK, isPerProfileStore<Note>),
  );

  readonly notes = computed(() => this.store()[this.profile.currentId()]);
  readonly pinned = computed(() => this.notes().find((note) => note.pinned));

  constructor() {
    effect(() => writeStorage(STORAGE_KEY, this.store()));
  }

  add(draft: NoteDraft): void {
    this.updateCurrent((notes) => [{ ...draft, id: createId(), pinned: false }, ...notes]);
  }

  update(id: string, draft: NoteDraft): void {
    this.updateCurrent((notes) => notes.map((note) => (note.id === id ? { ...note, ...draft } : note)));
  }

  remove(id: string): Note | undefined {
    const removed = this.notes().find((note) => note.id === id);
    this.updateCurrent((notes) => notes.filter((note) => note.id !== id));
    return removed;
  }

  restore(note: Note): void {
    this.updateCurrent((notes) => [note, ...notes]);
  }

  /** Une seule note épinglée à la fois : l'épingler remplace la précédente. */
  togglePin(id: string): void {
    this.updateCurrent((notes) =>
      notes.map((note) => (note.id === id ? { ...note, pinned: !note.pinned } : { ...note, pinned: false })),
    );
  }

  private updateCurrent(change: (notes: Note[]) => Note[]): void {
    const id = this.profile.currentId();
    this.store.update((store) => ({ ...store, [id]: change(store[id]) }));
  }
}
