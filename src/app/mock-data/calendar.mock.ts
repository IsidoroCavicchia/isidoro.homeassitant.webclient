import { CalendarEventTemplate } from '../shared/models/calendar.model';
import { ProfileId } from '../shared/models/profile.model';

export const CALENDAR_MOCK: Record<ProfileId, readonly CalendarEventTemplate[]> = {
  isidoro: [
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
  ],
  alyssa: [
    { id: 'me-1', title: 'Yoga', dayOffset: 0, start: '09:00', durationMin: 60, type: 'sport', location: 'Studio Zen' },
    { id: 'me-2', title: 'Déjeuner avec Camille', dayOffset: 0, start: '12:30', durationMin: 90, type: 'family' },
    { id: 'me-3', title: 'Appel fournisseur', dayOffset: 0, start: '16:00', durationMin: 30, type: 'call' },
    { id: 'me-4', title: 'Rendez-vous Dr Laurent', dayOffset: 2, start: '16:00', durationMin: 45, type: 'family' },
    { id: 'me-5', title: 'Atelier créatif', dayOffset: 3, start: '10:00', durationMin: 120, type: 'work' },
    { id: 'me-6', title: 'Pilates', dayOffset: 4, start: '18:30', durationMin: 60, type: 'sport' },
    { id: 'me-7', title: 'Déjeuner chez papa', dayOffset: 6, start: '12:00', durationMin: 180, type: 'family' },
    { id: 'me-8', title: 'Présentation collection', dayOffset: 9, start: '14:00', durationMin: 90, type: 'work' },
    { id: 'me-9', title: 'Yoga', dayOffset: -1, start: '09:00', durationMin: 60, type: 'sport' },
  ],
};
