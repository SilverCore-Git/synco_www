// Liens et informations globales du site.
// Les valeurs entre crochets sont des emplacements à compléter (repris tels quels du design).

// « Se connecter » / « Inscription » / « Créer mon organisation » passent par Keycloak :
// voir src/lib/auth.ts et components/AuthLink.
export const links = {
  silvercore: 'https://u.silvercore.fr/q/syncosilvercore',
  silvertransfert: 'https://u.silvercore.fr/q/syncosilvertransfert',
  instagram: 'https://u.silvercore.fr/q/syncoinstagram',
  github: 'https://u.silvercore.fr/q/syncogithub',
  /** Documentation technique (bouton « Consulter la documentation » de la section Technologie). */
  documentation: 'https://docs.synco.one',
};

/**
 * Page Contact (/contact) : liens désactivés temporairement (pas encore active).
 * Les liens restent affichés mais grisés et non cliquables. Passer à `true` pour les réactiver.
 * La page reste accessible en tapant directement l'adresse /contact.
 */
export const CONTACT_ENABLED = true;

export const contact = {
  /** Adresse affichée sur la page Contact (lien mailto et bouton « Copier l'adresse »). */
  email: 'contact@synco.one',
  /**
   * URL KwesForms qui reçoit le formulaire (POST multipart : name, email, topic, message).
   * Vide : rien n'est envoyé, la page affiche seulement l'écran de confirmation (comme le design).
   */
  formEndpoint: 'https://kwesforms.com/api/f/iXGgFueqg8Uw2GIdjdhj',
  topics: ['Demande de devis', 'Question sur Synco ou ses offres', 'Autre demande'],
  steps: [
    'Vous remplissez le formulaire',
    'Nous analysons votre demande',
    'Réponse par e-mail (adresse transmise dans le formulaire)',
  ],
};

export const mainNav = [
  { label: 'Accueil', to: '/#accueil' },
  { label: 'Présentation', to: '/presentation' },
  { label: 'Tarif', to: '/#tarif' },
  { label: 'FAQ', to: '/#faq' },
  { label: 'Contact', to: '/contact' },
];

export const footer = {
  tagline:
    'La collaboration d’équipe sans compromis\nsur la sécurité.',
  columns: [
    {
      title: 'Plan du site',
      items: [
        { label: 'Accueil', href: '/#accueil' },
        { label: 'Présentation', href: '/presentation' },
        { label: 'Tarif', href: '/#tarif' },
        { label: 'Configurateur', href: '/configurateur' },
        { label: 'FAQ', href: '/#faq' },
      ],
    },
    {
      title: 'Nous sommes',
      items: [
        { label: 'Silvercore', href: links.silvercore },
        { label: 'Silvertransfert', href: links.silvertransfert },
      ],
    },
    {
      title: 'Légal',
      items: [
        { label: 'Confidentialité', href: '#confidentialite' },
        { label: 'Mentions légales', href: '#mentions-legales' },
      ],
    },
  ] as { title: string; items: { label: string; href?: string }[] }[],
};
