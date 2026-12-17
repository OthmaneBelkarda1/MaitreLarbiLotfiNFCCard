import type { BusinessConfig } from './types'

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  MAÎTRE LARBI LOTFI — client configuration
 *  All client data for this card lives here. See README.md › Personnalisation.
 *
 *  ⚠️ Verified so far: name, portrait, mobile number, LinkedIn profile.
 *  Everything marked "À CONFIRMER" must be validated with the client before
 *  production (no public listing could be found for the practice).
 * ─────────────────────────────────────────────────────────────────────────────
 */
export const business: BusinessConfig = {
  company: {
    name: 'Maître Larbi Lotfi',
    activity: 'Avocat',
    slogan: 'Conseil, défense et accompagnement juridique.',
    eyebrow: 'Conseil & défense',
  },

  logo: {
    // Drop an official logo in /public/brand/ and set its path here, e.g.:
    // src: '/brand/logo.svg',
    // srcOnDark: '/brand/logo-white.svg',
    alt: 'Maître Larbi Lotfi, avocat',
    wordmark: { primary: 'Larbi Lotfi', secondary: 'AVOCAT' },
  },

  profile: {
    honorific: 'Maître',
    // À CONFIRMER : ordre prénom / nom (LinkedIn : « Maître Larbi Lotfi »).
    firstName: 'Larbi',
    lastName: 'Lotfi',
    role: 'Avocat',
    photo: '/images/larbi-lotfi-avatar.webp',
    photoJpeg: '/images/larbi-lotfi-vcard.jpg',
  },

  contact: {
    phone: '+212661970550',
    phoneDisplay: '+212 6 61 97 05 50',
    // ⚠️ À CONFIRMER : ce numéro est-il bien sur WhatsApp ?
    whatsapp: '212661970550',
    // À CONFIRMER — e-mail, site web et adresse du cabinet. Les blocs
    // correspondants (bouton E-mail, section Adresse, itinéraire…) s’affichent
    // automatiquement dès qu’ils sont renseignés :
    // email: 'contact@exemple.ma',
    // website: 'https://www.exemple.ma',
    // websiteDisplay: 'exemple.ma',
    // address: { street: '…', city: '…', country: 'Maroc' },
  },

  // Black & gold: deep ink tones from the portraits, warm gold leaf accents.
  theme: {
    midnight: '#09090B',
    navy: '#17171B',
    accent: '#C6A15B',
    accentLight: '#EAD9AE',
    pearl: '#F6F3ED',
    royal: '#7A5A2B',
    ink: '#141416',
  },

  hero: {
    asset: 'scales',
    poster: '/brand/scales-poster.webp',
    posterSrcSet: '/brand/scales-poster-640.webp 640w, /brand/scales-poster.webp 920w',
    materialColor: '#D4AF6A',
  },

  about: {
    title: 'Un avocat à vos côtés, à chaque étape.',
    text: 'Maître Larbi Lotfi vous conseille et vous accompagne, du premier échange jusqu’à la défense de vos intérêts.',
    // À CONFIRMER : remplacer par des faits vérifiés (barreau, années d’exercice, langues…).
    highlights: [
      { value: 'Conseil', label: 'et contentieux' },
      { value: 'Sur RDV', label: 'consultations' },
      { value: 'Maroc', label: 'avocat' },
    ],
    photo: {
      src: '/images/larbi-lotfi-standing.webp',
      alt: 'Portrait de Maître Larbi Lotfi en costume sombre',
      width: 480,
      height: 600,
    },
  },

  categories: {
    eyebrow: 'Accompagnement',
    title: 'Comment je peux vous aider',
    subtitle:
      'Un accompagnement juridique de bout en bout : comprendre votre situation, agir, et défendre vos intérêts.',
    // À CONFIRMER : domaines d’intervention exacts de Maître Lotfi.
    items: [
      {
        id: 'conseil',
        title: 'Conseil juridique',
        description: 'Analyse de votre situation, de vos droits et des options qui s’offrent à vous.',
        visual: 'counsel',
        whatsappMessage: 'Bonjour Maître, je souhaite obtenir un conseil juridique.',
      },
      {
        id: 'contentieux',
        title: 'Contentieux et représentation',
        description: 'Assistance et représentation devant les juridictions.',
        visual: 'litigation',
        whatsappMessage: 'Bonjour Maître, je souhaite être assisté(e) dans une procédure.',
      },
      {
        id: 'actes',
        title: 'Rédaction d’actes et de contrats',
        description: 'Rédaction et relecture de vos contrats et actes juridiques.',
        visual: 'contracts',
        whatsappMessage: 'Bonjour Maître, je souhaite faire rédiger ou relire un contrat.',
      },
      {
        id: 'suivi',
        title: 'Suivi de dossier',
        description: 'Un suivi rigoureux de votre dossier, à chaque étape.',
        visual: 'dossier',
        whatsappMessage: 'Bonjour Maître, je souhaite vous confier le suivi d’un dossier.',
      },
      {
        id: 'amiable',
        title: 'Règlement amiable',
        description: 'Recherche de solutions négociées pour éviter ou clore un litige.',
        visual: 'mediation',
        whatsappMessage: 'Bonjour Maître, je souhaite étudier une solution amiable à un litige.',
      },
    ],
  },

  quote: {
    eyebrow: 'Rendez-vous',
    title: 'Besoin d’un conseil juridique ?',
    text: 'Présentez brièvement votre situation sur WhatsApp ou par téléphone pour convenir d’un rendez-vous.',
    cta: 'Prendre rendez-vous',
    whatsappMessage: 'Bonjour Maître Lotfi, je souhaite prendre rendez-vous pour une consultation.',
  },

  share: {
    // Final production URL (custom domain or *.vercel.app), e.g. 'https://maitre-lotfi.ma'.
    // Leave empty to always use the URL the page is opened from.
    canonicalUrl: '',
    title: 'Maître Larbi Lotfi — Avocat',
    text: 'Carte de visite digitale de Maître Larbi Lotfi, avocat.',
  },

  social: [
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/maitre-larbi-lotfi-191aa61a2/',
      icon: 'linkedin',
    },
  ],

  seo: {
    title: 'Maître Larbi Lotfi — Avocat · Carte de visite digitale',
    description:
      'Maître Larbi Lotfi, avocat. Conseil juridique, contentieux et accompagnement. Appel, WhatsApp et prise de rendez-vous en un geste.',
  },

  popcard: {
    showBranding: false,
    // Optional link for the Popcard mention, e.g. 'https://popcard.ma'.
    url: '',
  },
}

export default business
