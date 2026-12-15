import { CalendarEventTemplate } from '../shared/models/calendar.model';

export const CALENDAR_MOCK: readonly CalendarEventTemplate[] = [
  { id: 'ie-1', title: 'Réunion projet Gecko', dayOffset: 0, start: '10:00', durationMin: 60, type: 'work', location: 'Salle Atlas' },
  { id: 'ie-2', title: 'Call client', dayOffset: 0, start: '14:00', durationMin: 60, type: 'call' },
  { id: 'ie-3', title: 'Sport - Basic-Fit', dayOffset: 0, start: '17:00', durationMin: 60, type: 'sport', location: 'Basic-Fit Louise' },
  { id: 'ie-4', title: 'Point hebdo équipe', dayOffset: 1, start: '09:30', durationMin: 45, type: 'work' },
  { id: 'ie-5', title: 'Dîner chez Camille', dayOffset: 2, start: '19:30', durationMin: 150, type: 'family' },
  { id: 'ie-6', title: 'Revue de sprint', dayOffset: 3, start: '11:00', durationMin: 90, type: 'work' },
  { id: 'ie-7', title: 'Appel mutualité', dayOffset: 3, start: '15:00', durationMin: 30, type: 'call' },
  { id: 'ie-8', title: 'Course à pied', dayOffset: 5, start: '08:00', durationMin: 60, type: 'sport' },
  { id: 'ie-9', title: 'Déjeuner en famille', dayOffset: 6, start: '12:30', durationMin: 120, type: 'family' },
  { id: 'ie-10', title: 'Atelier architecture', dayOffset: 8, start: '14:00', durationMin: 120, type: 'work' },
  { id: 'ie-11', title: 'Rétrospective', dayOffset: -2, start: '16:00', durationMin: 60, type: 'work' },
  { id: 'ie-12', title: 'Sport - Basic-Fit', dayOffset: -3, start: '18:00', durationMin: 60, type: 'sport' },
];
