import { Mail } from '../shared/models/mail.model';

export const MAIL_MOCK: readonly Mail[] = [
  {
    id: 'i-1',
    sender: 'Solidaris',
    subject: 'Votre attestation mutualité',
    preview: 'Votre attestation mutualité',
    body: "Bonjour,\n\nVotre attestation de mutualité pour l'année en cours est disponible. Vous pouvez la télécharger depuis votre espace personnel.\n\nCordialement,\nLe service membres",
    time: '09:12',
    unread: true,
  },
  {
    id: 'i-2',
    sender: 'Microsoft',
    subject: 'Nouvelle mise à jour disponible',
    preview: 'Nouvelle mise à jour disponible…',
    body: "Une nouvelle mise à jour de votre appareil Surface est disponible. Elle améliore la stabilité et la sécurité. L'installation prend environ 10 minutes.",
    time: '08:47',
    unread: true,
  },
  {
    id: 'i-3',
    sender: 'Netflix',
    subject: 'Votre abonnement',
    preview: 'Votre abonnement',
    body: "Votre abonnement a bien été renouvelé. Merci de votre fidélité et bon visionnage !",
    time: 'Hier',
    unread: false,
  },
  {
    id: 'i-4',
    sender: 'bpost',
    subject: 'Votre colis arrive demain',
    preview: 'Livraison prévue entre 10h et 14h',
    body: "Bonne nouvelle : votre colis sera livré demain entre 10h et 14h. Vous pouvez suivre la livraison en temps réel depuis l'application.",
    time: 'Hier',
    unread: true,
  },
  {
    id: 'i-5',
    sender: 'Camille',
    subject: 'Week-end à la côte ?',
    preview: 'On part samedi si la météo tient…',
    body: "Salut ! On part samedi à la côte si la météo tient. Tu es partant ? On peut covoiturer et réserver un restaurant à Ostende.",
    time: 'Lun.',
    unread: false,
  },
];
