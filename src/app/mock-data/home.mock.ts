import { Room } from '../shared/models/home.model';

export const ROOMS_MOCK: readonly Room[] = [
  {
    id: 'living',
    name: 'Salon',
    icon: 'sofa',
    devices: [
      { id: 'living-ceiling', name: 'Plafonnier', kind: 'light', on: true, value: 70 },
      { id: 'living-lamp', name: 'Lampe d’appoint', kind: 'light', on: false, value: 40 },
      { id: 'living-heat', name: 'Chauffage', kind: 'thermostat', on: true, value: 21 },
      { id: 'living-tv', name: 'Télévision', kind: 'plug', on: true, value: 90 },
    ],
  },
  {
    id: 'kitchen',
    name: 'Cuisine',
    icon: 'utensils',
    devices: [
      { id: 'kitchen-light', name: 'Éclairage plan de travail', kind: 'light', on: true, value: 100 },
      { id: 'kitchen-coffee', name: 'Machine à café', kind: 'plug', on: false, value: 1200 },
    ],
  },
  {
    id: 'bedroom',
    name: 'Chambre',
    icon: 'bed',
    devices: [
      { id: 'bedroom-light', name: 'Plafonnier', kind: 'light', on: false, value: 50 },
      { id: 'bedroom-heat', name: 'Chauffage', kind: 'thermostat', on: true, value: 18 },
    ],
  },
  {
    id: 'office',
    name: 'Bureau',
    icon: 'monitor',
    devices: [
      { id: 'office-light', name: 'Lampe de bureau', kind: 'light', on: true, value: 85 },
      { id: 'office-heat', name: 'Chauffage', kind: 'thermostat', on: true, value: 20 },
      { id: 'office-pc', name: 'Prise multimédia', kind: 'plug', on: true, value: 150 },
    ],
  },
];
