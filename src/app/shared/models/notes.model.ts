import { PROFILE_IDS, ProfileId } from './profile.model';

export interface Task {
  readonly id: string;
  readonly title: string;
  readonly done: boolean;
}

export type NoteColor = 'yellow' | 'blue' | 'green' | 'pink';

export const NOTE_COLORS: readonly { readonly value: NoteColor; readonly label: string }[] = [
  { value: 'yellow', label: 'Jaune' },
  { value: 'blue', label: 'Bleu' },
  { value: 'green', label: 'Vert' },
  { value: 'pink', label: 'Rose' },
];

export interface Note {
  readonly id: string;
  readonly title: string;
  readonly content: string;
  readonly color: NoteColor;
  readonly pinned: boolean;
}

export type NoteDraft = Pick<Note, 'title' | 'content' | 'color'>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function isPerProfileStore<T>(value: unknown): value is Record<ProfileId, T[]> {
  return isRecord(value) && PROFILE_IDS.every((id) => Array.isArray(value[id]));
}
