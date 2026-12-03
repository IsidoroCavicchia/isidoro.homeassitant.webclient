import { Note, Task } from '../shared/models/notes.model';
import { ProfileId } from '../shared/models/profile.model';

export const TASKS_MOCK: Record<ProfileId, Task[]> = {
  isidoro: [
    { id: 'it-1', title: 'Acheter du lait', done: true },
    { id: 'it-2', title: 'Appeler maman', done: false },
    { id: 'it-3', title: 'Préparer voyage Okinawa', done: false },
    { id: 'it-4', title: 'Réserver hôtel Cape Verde', done: false },
  ],
  alyssa: [
    { id: 'mt-1', title: 'Rendre les livres à la bibliothèque', done: true },
    { id: 'mt-2', title: 'Commander le cadeau de Camille', done: false },
    { id: 'mt-3', title: 'Prendre rendez-vous chez le coiffeur', done: false },
    { id: 'mt-4', title: 'Planifier le menu de dimanche', done: false },
  ],
};

export const NOTES_MOCK: Record<ProfileId, Note[]> = {
  isidoro: [
    { id: 'in-1', title: 'Profiter de la vie !', content: 'Profiter de la vie !', color: 'yellow', pinned: true },
    { id: 'in-2', title: 'Idées voyage Okinawa', content: "Plages de Kouri, aquarium Churaumi, cuisine locale (soba d'Okinawa). Louer une voiture.", color: 'blue', pinned: false },
    { id: 'in-3', title: 'Courses de la semaine', content: 'Pâtes, tomates, basilic, fromage, café, lait, pain complet.', color: 'green', pinned: false },
    { id: 'in-4', title: 'Cadeau anniversaire', content: 'Penser à un cadeau pour Alyssa : un week-end surprise ?', color: 'pink', pinned: false },
  ],
  alyssa: [
    { id: 'mn-1', title: 'Respire, tout va bien', content: 'Respire, tout va bien.', color: 'pink', pinned: true },
    { id: 'mn-2', title: 'Inspirations déco', content: 'Teintes sauge et bois clair pour le salon. Plantes suspendues.', color: 'green', pinned: false },
    { id: 'mn-3', title: 'Recette du dimanche', content: 'Gratin dauphinois, poulet rôti au citron, tarte aux pommes.', color: 'yellow', pinned: false },
  ],
};
