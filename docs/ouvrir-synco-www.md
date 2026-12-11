# Site (synco_www) : bouton « Ouvrir Synco » quand l'utilisateur est connecté

## Objectif
Quand l'utilisateur a une session Synco active, la nav affiche un seul bouton « Ouvrir Synco »
(lien vers `APP_URL`, https://app.synco.one/) à la place de « Inscription » + « Se connecter ».

## Pourquoi pas keycloak-js
keycloak-js sait vérifier la session (`onLoad: 'check-sso'`), mais en silencieux il passe par une
iframe sur `auth.silvercore.fr`, un autre site que `synco.one` : ça demande les cookies tiers,
bloqués par Safari, Firefox et Brave. Ça ne marcherait que sur Chrome, et chargerait keycloak-js
à chaque visite.

## Principe
L'app (app.synco.one) pose un cookie indicatif `synco_session=1` sur le domaine `.synco.one`
à la connexion et l'efface à la déconnexion (voir `ouvrir-synco-app.md`). Le site le lit en JS :
pas d'appel réseau, pas de keycloak-js au chargement.
Prérequis : le site est servi sur un domaine `synco.one` (synco.one / www.synco.one).

Le cookie n'est qu'un indice d'affichage. S'il est périmé, « Ouvrir Synco » mène à l'app, qui
redemande la connexion.

## Changements
1. `src/lib/auth.ts`
   - `export const SESSION_COOKIE = 'synco_session';`
   - `export function hasSession(): boolean` : teste `document.cookie`
     (`/(?:^|;\s*)synco_session=1(?:;|$)/`), `false` si `document` n'existe pas.
   - Compléter le commentaire d'en-tête avec le contrat du cookie.
2. `src/components/Header.tsx`
   - `const [loggedIn, setLoggedIn] = useState(hasSession);` puis re-tester sur `pageshow` et
     `visibilitychange` (retour depuis l'app, bfcache après une déconnexion).
   - Desktop : si `loggedIn`, un seul `<a href={APP_URL}>Ouvrir Synco</a>` au style actuel de
     « Se connecter » (`bg-accent`, `text-ink`) à la place des deux `AuthLink`.
   - Menu mobile : si `loggedIn`, un seul bouton pleine largeur « Ouvrir Synco » (style accent,
     `onClick={close}`) à la place de la grille à 2 colonnes.
3. `CLAUDE.md` : mentionner le cookie `synco_session` et le bouton dans la puce `src/lib/auth.ts`.

Hors périmètre : « Créer mon organisation » et les autres `AuthLink` hors nav ne changent pas.

## Vérification
- `bun run build`.
- `bun run dev`, console sur localhost:3000 : `document.cookie = 'synco_session=1; Path=/'`,
  recharger : « Ouvrir Synco » (desktop et menu mobile < 1024 px), lien vers https://app.synco.one/.
- `document.cookie = 'synco_session=; Path=/; Max-Age=0'`, recharger : les deux boutons reviennent.
- En prod, une fois l'app à jour : connexion dans l'app → « Ouvrir Synco » sur le site ;
  déconnexion dans l'app → boutons d'origine.
