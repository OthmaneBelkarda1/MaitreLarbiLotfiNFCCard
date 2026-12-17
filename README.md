# Maître Larbi Lotfi — Carte de visite digitale NFC (Popcard)

Carte de visite NFC premium de **Maître Larbi Lotfi, avocat**, construite sur le template Popcard (même base que MEDICAB DENTAL).
Site statique d'une seule page (React · TypeScript · Vite · Tailwind CSS 4 · Three.js / React Three Fiber · Framer Motion), sans backend, prêt pour Vercel.

| | |
|---|---|
| Identité | Noir & or : laque noire, feuille d'or, ivoire. Titres en Cormorant Garamond, interface en Manrope / Inter |
| Pièce 3D | Balance de la justice dorée, procédurale (0 octet de modèle à télécharger). Le fléau s'incline vers le doigt ou la souris |
| JS initial | ≈ 130 kB gzip. three.js n'est jamais dans le bundle initial : il se charge à la première interaction |

---

## 1. Développement

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # vérification des types + build de production dans dist/
npm run preview      # sert dist/ en local (test sur téléphone via l'IP du réseau local)
```

Node ≥ 22.6 requis.

### Structure

```
src/
  config/
    business.ts        ← TOUTES les données client (seul fichier à modifier)
    types.ts           ← schéma de configuration (documenté)
  components/
    PremiumHero.tsx            hero : logo, scène 3D, « Maître / Larbi Lotfi / AVOCAT », actions
    HeroVisual.tsx             poster + scène WebGL chargée à la demande, repli, pause hors écran
    three/ScalesScene.tsx      balance de la justice procédurale, or métallique, éclairage studio
    InteractiveBusinessCard.tsx  carte CSS 3D : recto laque noire & or, verso ivoire (portrait + QR)
    ContactActions.tsx         portrait + « Enregistrer le contact » + Appeler / WhatsApp / LinkedIn
    AboutSection.tsx           texte + portrait en pied dans un cadre doré
    BentoServices.tsx · CategoryVisual.tsx   5 axes d'accompagnement, illustrations originales
    QuoteCTA.tsx               « Prendre rendez-vous » (WhatsApp pré-rempli)
    LocationSection.tsx        adresse + itinéraire (masquée tant qu'aucune adresse n'est saisie)
    SharePanel.tsx · ShareModal.tsx · StickyContact.tsx · Footer.tsx
  lib/vcard.ts                 générateur vCard 3.0 (photo incluse au build)
  lib/cardPdf.ts               carte PDF 85,6 × 54 mm (recto), liens cliquables
scripts/render-assets.mjs      régénère poster 3D / image de partage / icône
source-photos/                 photos d'origine fournies (hors Git, non publiées)
```

---

## 2. ⚠️ À confirmer avec Maître Lotfi avant la mise en production

Aucune fiche publique du cabinet n'a pu être consultée (LinkedIn et la fiche Google bloquent la lecture automatique).
**Vérifié :** nom, photos, numéro mobile, profil LinkedIn. Tout le reste est à valider dans `src/config/business.ts` :

- **WhatsApp** : `contact.whatsapp` reprend le mobile (`212661970550`). Confirmer que ce numéro est bien sur WhatsApp.
- **Prénom / nom** : `Larbi` (prénom) / `Lotfi` (nom) est supposé. Ça compte pour la fiche contact (champ N de la vCard).
- **E-mail, site web, adresse du cabinet** : non renseignés. Dès qu'ils sont ajoutés, le bouton E-mail, la ligne sur la carte, la **section Adresse avec itinéraire Google Maps** et le champ ADR de la vCard apparaissent automatiquement.
- **Barreau, domaines d'intervention, langues, années d'exercice** : les 5 axes (`categories`) et les chiffres clés (`about.highlights`) sont volontairement génériques (conseil, contentieux, rédaction d'actes, suivi de dossier, règlement amiable). Les remplacer par ses vrais domaines (ex. droit des affaires, famille, pénal, immobilier…) et des faits vérifiés.
- **Logo** : le sceau « balance » est un emblème créé pour la carte (`src/components/ui/BrandMark.tsx`). Si le cabinet a un logo officiel, renseigner `logo.src`.

---

## 3. Personnalisation (white-label)

Tout ce qui est propre au client est dans **`src/config/business.ts`**. Les composants ne contiennent aucune donnée client en dur.

| Clé | Rôle |
|---|---|
| `company` | Nom, activité, slogan, ligne au-dessus du titre (`eyebrow`) |
| `logo` | Fichiers `src` / `srcOnDark` optionnels. Sinon, logo typographique (sceau + wordmark Cormorant) |
| `profile` | Civilité (`Maître`), prénom, nom, fonction, `photo` (avatar) et `photoJpeg` (photo de la vCard) |
| `contact` | Téléphone (E.164 + affichage), WhatsApp, et en option e-mail, site, adresse |
| `theme` | Palette (midnight, navy, accent or, accentLight champagne, pearl ivoire, royal bronze, ink) appliquée partout, y compris à l'éclairage 3D |
| `hero` | Objet 3D (`'scales'` ou `'none'`), poster, couleur du métal |
| `about` | Titre, texte, chiffres clés **vérifiés**, photo portrait 4:5 |
| `categories` | Axes d'accompagnement : titre, description, illustration intégrée ou photo sous licence, message WhatsApp |
| `quote` | Section rendez-vous et message WhatsApp pré-rempli |
| `share` | `canonicalUrl` (optionnel), titre/texte de partage |
| `social` | Liens sociaux (LinkedIn renseigné). Les premiers apparaissent dans les actions rapides et sur la carte |
| `seo` | Titre et description de la page |
| `popcard` | Mention « Powered by Popcard » |

**Contraste :** l'or (`accent`) est décoratif. Sur fond clair, le texte doré utilise `royal` (bronze, contraste AA).

### Régénérer les images (couleurs, logo, 3D, photo)

```bash
npm run dev                 # terminal 1
npm run render:assets       # terminal 2 (utilise Chrome installé)
```

Produit `public/brand/scales-poster.webp` (+ 640 px), `og-image.jpg` (aperçu de lien WhatsApp/LinkedIn avec le portrait) et `apple-touch-icon.png`.
Mettre aussi à jour `public/favicon.svg` si l'emblème change.

---

## 4. Déploiement sur Vercel

1. Pousser le projet sur un dépôt Git (GitHub/GitLab/Bitbucket).
2. vercel.com : **Add New → Project → Import**. Vite est détecté ; `vercel.json` définit déjà le build, le dossier de sortie, le cache et le type `text/vcard` de `/contact.vcf`.
3. Déployer. Optionnel : **Settings → Domains** pour un domaine personnalisé, puis renseigner `share.canonicalUrl`.

En ligne de commande : `npm i -g vercel && vercel --prod`.

La vCard est générée au build depuis `business.ts` (`dist/contact.vcf`), **avec la photo** de Maître Lotfi : elle correspond toujours à la configuration.

---

## 5. Programmer la carte NFC

1. Cartes NTAG213/215/216 (compatibles iPhone et Android).
2. Application **NFC Tools** (iOS / Android).
3. **Écrire → Ajouter un enregistrement → URL/URI** → saisir l'**URL de production finale** (`https://…`).
4. Écrire, puis tester sur iPhone (lecture automatique dès l'iPhone XS, écran déverrouillé) et sur Android (NFC activé).
5. Optionnel : **verrouiller** la puce (irréversible), seulement après validation de l'URL finale.

Astuce : encoder une URL que vous maîtrisez dans la durée (domaine propre ou redirection) pour pouvoir changer la destination sans reprogrammer les cartes.

Le QR code du site (verso de la carte et « Partager ») pointe vers la même URL, pour les téléphones sans NFC.

---

## 6. Choix techniques

- **Balance 3D procédurale** : socle en laque noire (lathe), colonne et fléau dorés (lathe + tube), plateaux avec rebord réel, chaînes. Matériau `MeshPhysicalMaterial` métallique (metalness 1, clearcoat) éclairé par un environnement studio cuit une fois en PMREM (aucun HDR téléchargé). Le fléau oscille doucement et penche vers le pointeur ; les plateaux restent d'aplomb.
- **Performance mobile** : le poster (rendu de la même scène) s'affiche instantanément ; WebGL se charge à la première interaction ou après 5 s, puis apparaît en fondu. DPR plafonné à 1,75 sur mobile, abaissé si les FPS chutent ; rendu en pause hors écran.
- **Repli** : sans WebGL, le poster reste (avec un flottement CSS). Les actions de contact ne dépendent jamais des animations.
- **Accessibilité** : `prefers-reduced-motion` respecté, carte utilisable au clavier, toasts `aria-live`, modale de partage avec gestion du focus et Échap.
- **vCard** : version 3.0 avec civilité, photo JPEG, profil LinkedIn. Sur iOS, `/contact.vcf` ouvre la fiche native « Ajouter le contact » ; ailleurs, le fichier est téléchargé.

### Route de développement

`/?render=poster` (serveur de dev uniquement, exclue du build) affiche la balance seule sur fond transparent pour `render:assets`.
