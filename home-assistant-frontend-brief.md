# Brief Claude --- Home Assistant Dashboard (frontend Angular)

## Objectif

Créer le **frontend uniquement** d'un assistant personnel / dashboard
domestique destiné à fonctionner sur une Microsoft Surface, avec une
interface élégante, tactile, fluide et entièrement responsive. Le
backend n'est pas dans le périmètre : toutes les données doivent être
fictives et fournies par des services mockés côté Angular.

Construire une expérience visuelle inspirée d'un dashboard premium en
**dark glassmorphism**, avec une variante claire cohérente. L'interface
doit être agréable sur écran tactile, sans surcharge, avec des cartes
arrondies, une hiérarchie visuelle nette et des animations discrètes.

## Stack et décisions

-   Angular récent et stable, **standalone** uniquement.
-   TypeScript strict.
-   Angular Router et routes lazy-loaded pour les grandes sections.
-   SCSS.
-   **PrimeNG** comme bibliothèque de composants : elle est retenue pour
    son système de thème/design tokens et la facilité de
    personnalisation. Ne pas mélanger Angular Material et PrimeNG.
-   Icônes : PrimeIcons, ou Lucide si déjà installé et cohérent.
-   Utiliser les Angular Signals pour l'état local lorsque cela
    simplifie le code.
-   Pas de backend, pas d'appel réseau, pas d'authentification réelle,
    pas d'intégration Gmail/Google Calendar/domotique à ce stade.
-   Ne pas ajouter de dépendances inutiles.

## Direction artistique

### Ambiance

-   Interface premium, moderne, calme et chaleureuse.
-   Mode sombre par défaut : fond bleu nuit/indigo, surfaces légèrement
    translucides, contours subtils, ombres douces et accents cyan/bleu.
-   Mode clair : fond gris bleuté très pâle, surfaces blanches, textes
    foncés, mêmes accents et mêmes niveaux de contraste.
-   Prévoir un switch clair/sombre accessible depuis la navigation ou
    les paramètres.
-   Le thème doit être piloté par des **variables CSS/design tokens**
    centralisées, pas par des couleurs répétées en dur dans chaque
    composant.
-   Respecter les contrastes et les états focus/hover/disabled.
-   Transitions courtes et sobres (environ 150--250 ms), sans effets
    excessifs.
-   Utiliser un paysage panoramique discret en haut du dashboard si une
    image locale est disponible. Prévoir un fallback gradient sans
    dépendance à une URL externe.

### Mise en page

-   Optimiser d'abord pour une Surface en paysage (écran tactile), tout
    en restant utilisable sur laptop et mobile.
-   Sidebar verticale à gauche, avec icône et libellé :
    -   Accueil
    -   Calendrier
    -   Notes
    -   Maison
    -   Paramètres
-   En bas de la sidebar : toggle de thème et avatar/profil.
-   Zone principale avec header de bienvenue, date/heure simulée ou
    locale et notifications.
-   Grille de widgets responsive avec cartes à coins arrondis.
-   Éviter les scrolls inutiles sur une Surface en résolution
    confortable, mais conserver un scroll naturel si le contenu dépasse.
-   Le dashboard ne doit pas être une simple maquette statique : les
    contrôles visibles doivent fonctionner localement.

## Multi-profils (simulation frontend)

Prévoir un sélecteur de profil facilement accessible dans la
sidebar/header :

-   Isidoro
-   Maëva

Le switch doit mettre à jour le nom/avatar de bienvenue et les données
personnelles affichées (mails, événements, notes et rappels) à partir de
jeux de données fictifs distincts. La section « Maison » peut afficher
des données communes.

Important : ce sélecteur est **une simulation d'interface seulement**.
Ne pas présenter cela comme une sécurité ou une authentification réelle.

## Dashboard --- contenu des widgets

### 1. Météo

Carte météo proéminente :

-   Ville : Bruxelles (valeur fictive/configurable).
-   Température actuelle, condition météo et icône.
-   Températures min/max.
-   Vent et probabilité de pluie.
-   Mini-prévisions pour les 3 prochains jours.
-   Données statiques mockées, clairement isolées dans un
    fichier/service.

### 2. Mails et agenda

Carte combinée en deux colonnes :

-   Nombre de nouveaux mails.
-   Liste de 2--3 mails fictifs : expéditeur, objet/extrait, heure et
    indicateur non lu.
-   Aperçu des événements du jour : heure, durée, titre et couleur/type.
-   Bouton « Voir tout » ouvrant une page ou vue dédiée mockée.
-   Ne pas connecter de compte mail ni appeler d'API.

### 3. Notes et rappels

-   Aperçu d'une note épinglée, au style post-it.
-   Liste de tâches avec checkbox.
-   Ajouter une tâche via un petit formulaire/dialogue PrimeNG.
-   Marquer une tâche terminée (état réactif).
-   Filtrer ou distinguer les éléments terminés.
-   Données initiales mockées ; persistance locale facultative via
    localStorage, sans prétendre être synchronisée.

### 4. Actions rapides

Cartes/boutons tactiles pour :

-   Contrôler ma maison
-   Ma musique
-   Ajouter une tâche
-   Ouvrir le navigateur

Ces actions peuvent ouvrir des dialogues ou afficher un toast « Fonction
bientôt disponible » ; aucune commande système ou domotique réelle ne
doit être exécutée.

## Pages / navigation

Créer au minimum :

-   **Accueil** : dashboard complet décrit ci-dessus.
-   **Calendrier** : vue mensuelle ou agenda de la journée avec
    événements mockés ; navigation de date simple.
-   **Notes** : liste et création/édition de notes fictives.
-   **Maison** : interface illustrative de pièces et appareils
    (lumières, température, prises), contrôles simulés avec état local.
-   **Paramètres** : thème clair/sombre, profil courant, préférences UI
    basiques.

Utiliser des routes standalone et lazy loading si pertinent. Les liens
de navigation doivent être fonctionnels.

## Architecture souhaitée

Organiser le code de manière claire et évolutive, sans sur-ingénierie :

``` text
src/app/
  core/
    services/
      theme.service.ts
      profile.service.ts
  shared/
    components/
      profile-switcher/
      app-sidebar/
      widget-card/
    models/
  features/
    dashboard/
      components/
      pages/
      dashboard.routes.ts
    calendar/
    notes/
    home/
    settings/
  mock-data/
    weather.mock.ts
    mail.mock.ts
    calendar.mock.ts
    notes.mock.ts
    home.mock.ts
  app.routes.ts
  app.config.ts
```

Adapter cette structure si une solution Angular idiomatique plus simple
est préférable. Éviter les composants gigantesques : extraire les
widgets réutilisables. Garder les modèles TypeScript explicites.

## Comportements attendus

-   Toggle de thème clair/sombre qui s'applique immédiatement à toute
    l'application.
-   Mémoriser le thème et le profil sélectionné dans localStorage si
    simple.
-   Switch de profil qui actualise les données personnelles du
    dashboard.
-   Navigation active visuellement identifiable.
-   Checkbox de tâche fonctionnelle.
-   Création locale de tâche/note.
-   Dialogues et toasts PrimeNG fonctionnels.
-   Affichage de données mockées sans loaders artificiels excessifs.
-   Prévoir états vides élégants.

## Qualité et accessibilité

-   Composants standalone, code typé et lisible.
-   Éviter `any`.
-   Utiliser les composants PrimeNG seulement lorsqu'ils apportent une
    vraie valeur ; conserver le styling maison pour les cartes et le
    layout.
-   Ne pas coder les couleurs directement dans les templates.
-   Responsive : desktop/Surface, tablette portrait et mobile.
-   Support clavier, focus visible, labels accessibles, tailles de
    cibles tactiles confortables (idéalement 44 px minimum).
-   Respecter `prefers-reduced-motion`.
-   Pas de secrets, credentials, OAuth ou stockage de tokens.
-   Pas de backend ni de faux endpoints HTTP.

## Résultat attendu

1.  Générer l'application Angular complète, compilable et fonctionnelle.
2.  Implémenter le layout, les pages, les widgets et les interactions
    mockées.
3.  Fournir les commandes exactes d'installation/démarrage.
4.  Expliquer brièvement les principaux choix d'architecture.
5.  Vérifier la compilation et corriger les erreurs
    TypeScript/Angular/PrimeNG.
6.  Si un détail manque, choisir une option raisonnable et poursuivre
    plutôt que bloquer le travail par une série de questions.

## Priorité

**La qualité du design et la cohérence visuelle sont prioritaires**,
sans sacrifier la structure Angular. Le résultat doit ressembler à un
véritable produit fini, pas à une page d'administration générique ni à
une collection de composants PrimeNG par défaut.
