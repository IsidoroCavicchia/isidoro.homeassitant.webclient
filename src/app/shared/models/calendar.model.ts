export type EventType = 'work' | 'call' | 'sport' | 'family';

export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  work: 'Travail',
  call: 'Appel',
  sport: 'Sport',
  family: 'Famille',
};

/** Événement fictif défini relativement à « aujourd'hui » pour rester pertinent chaque jour. */
export interface CalendarEventTemplate {
  readonly id: string;
  readonly title: string;
  readonly dayOffset: number;
  readonly start: string;
  readonly durationMin: number;
  readonly type: EventType;
  readonly location?: string;
}

export interface CalendarEvent {
  readonly id: string;
  readonly title: string;
  readonly dateKey: string;
  readonly start: string;
  readonly end: string;
  readonly durationMin: number;
  readonly type: EventType;
  readonly location?: string;
}
