# Synco — site vitrine

Site de Synco (Vite + React 19 + TypeScript + Tailwind CSS v4 + React Router),
construit à partir du design Artifacts « Synco — Landing page ».

## Démarrer

Le projet utilise [Bun](https://bun.sh).

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # vérification TypeScript + build de production dans dist/
```

## Pages

| Route            | Contenu                                                         |
| ---------------- | --------------------------------------------------------------- |
| `/`              | Accueil, Technologie, Tarif, FAQ, footer                        |
| `/presentation`  | Scrollytelling : le mock-up de l'application se construit au défilement |
| `/contact`       | Page contact (formulaire, e-mail, étapes)                       |
| `/configurateur` | Estimation du prix de l'offre Équipe (utilisateurs, stockage, modules) |
| `/connexion`     | Retour de Keycloak après connexion / inscription, puis redirection vers l'application |

## Interrupteurs

Deux constantes permettent d'activer ou de désactiver des parties du site sans toucher au reste :

| Constante         | Fichier             | Valeur actuelle | Effet quand elle vaut `false` |
| ----------------- | ------------------- | --------------- | ----------------------------- |
| `PRICING_ENABLED` | `src/lib/pricing.ts` | `false`        | Le bouton « Faire une estimation » de l'offre Équipe est remplacé par un « Non disponible » en pointillés, non cliquable ; le lien « Configurateur » du footer est grisé et non cliquable ; la route `/configurateur` redirige vers `/`. Le bouton « Nous contacter » de l'offre Dédié n'en dépend pas. |
| `CONTACT_ENABLED` | `src/data/site.ts`  | `true`          | Tous les liens vers `/contact` (dont l'entrée « Contact » du menu et le bouton « Nous contacter ») restent visibles mais sont grisés et non cliquables. La page reste accessible en tapant l'adresse `/contact`. |

Passer la constante à `true` réactive la fonctionnalité. Tout nouveau lien vers la page contact doit
passer par le composant `ContactLink` pour respecter `CONTACT_ENABLED`.

## Organisation

```
src/
  components/   Header, Footer, Layout, ScrollToHash, icônes SVG
  pages/        Home, Presentation, Contact, Configurateur, Connexion
  sections/
    home/         Hero, Technology, Pricing, Faq
    presentation/ app-mockup.html + presentation.css (mock-up animé repris du design)
  data/         site.ts (liens, nav, footer, page contact), faq.ts
  lib/          pricing.ts (grille tarifaire + calcul de l'estimation), auth.ts (Keycloak)
  index.css     tokens de design (couleurs, polices) pour Tailwind
public/brand/   logo, favicon, bannière
```

- Les textes entre crochets (`[Logo partenaire]`, `[E-mail]`, `[Présentation workspace]`…) sont
  des emplacements à compléter, repris tels quels du design.
- Les URL des réseaux sociaux sont dans `src/data/site.ts`.
- La connexion / inscription passe par Keycloak (`src/lib/auth.ts`). La configuration vient des
  variables `VITE_KEYCLOAK_URL`, `VITE_KEYCLOAK_REALM` et `VITE_KEYCLOAK_CLIENT_ID` : `.env` pour le
  dev, `.env.production` pour le build. Ces deux fichiers ne sont pas versionnés : les créer à partir
  de `.env.example`.
- Les prix se modifient à un seul endroit : `src/lib/pricing.ts` (utilisés par la page Tarif
  et le configurateur).
- En production, le serveur doit renvoyer `index.html` pour toutes les routes (fallback SPA).

## Docker

`Dockerfile` construit le site avec Bun puis le sert avec nginx (`nginx.conf` : fallback SPA,
cache long sur `/assets/`). Le workflow `.github/workflows/docker.yml` pousse l'image
`ghcr.io/silvercore-git/synco-www` à chaque push sur `main` ou tag `v*` (secrets `GHCR_USER`
et `GHCR_TOKEN` requis).

```bash
docker build -t synco-www .
docker run -p 8080:80 synco-www   # http://localhost:8080
```
