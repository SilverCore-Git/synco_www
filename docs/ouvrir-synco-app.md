# App (app.synco.one) : cookie `synco_session` pour le site vitrine

## Objectif
Le site vitrine (synco.one) affiche « Ouvrir Synco » au lieu de « Inscription » / « Se connecter »
quand l'utilisateur est connecté. Il ne peut pas interroger Keycloak de façon fiable (cookies
tiers bloqués), donc l'app lui laisse un indice : un cookie partagé sur `.synco.one`.

## Contrat du cookie
| Attribut | Valeur |
|---|---|
| Nom | `synco_session` |
| Valeur | `1` (aucune donnée sensible : ni jeton, ni identifiant) |
| Domain | `.synco.one` (lisible par synco.one, www.synco.one, app.synco.one) |
| Path | `/` |
| Secure | oui |
| SameSite | `Lax` |
| HttpOnly | **non** (le site le lit en JavaScript) |
| Durée | `Max-Age` ≈ durée max de la session SSO Keycloak (ex. 30 jours = 2592000) |

## Quand le poser / l'effacer
- **Poser** : après chaque connexion réussie (init keycloak-js `authenticated === true`, y compris
  retour SSO silencieux depuis le site) et éventuellement à chaque refresh de jeton réussi pour
  prolonger la durée.
- **Effacer** : à la déconnexion (avant `keycloak.logout()`), et quand la session est perdue
  (`onAuthLogout`, `onAuthRefreshError`, refresh token expiré).

## Exemple
```ts
const COOKIE = 'synco_session';
const ATTRS = 'Domain=.synco.one; Path=/; Secure; SameSite=Lax';

export function markSession() {
  document.cookie = `${COOKIE}=1; ${ATTRS}; Max-Age=2592000`;
}
export function clearSession() {
  document.cookie = `${COOKIE}=; ${ATTRS}; Max-Age=0`;
}

// Branchements keycloak-js
keycloak.onAuthSuccess = markSession;
keycloak.onAuthRefreshSuccess = markSession;
keycloak.onAuthLogout = clearSession;
keycloak.onAuthRefreshError = clearSession;
// Avant la déconnexion volontaire :
clearSession(); await keycloak.logout({ redirectUri: ... });
```
(Si l'app a un backend, il peut aussi poser/effacer ce cookie en `Set-Cookie` avec les mêmes
attributs, toujours sans HttpOnly.)

## Points d'attention
- Les attributs `Domain` et `Path` doivent être identiques pour poser et effacer, sinon le
  cookie n'est pas supprimé.
- En local (localhost), `Domain=.synco.one` est refusé par le navigateur : pas de cookie en dev,
  c'est normal.
- Un cookie périmé n'est pas grave : le site affiche « Ouvrir Synco », l'app redemande la connexion
  et efface/re-pose le cookie.

## Vérification
- Se connecter sur app.synco.one, DevTools → Application → Cookies : `synco_session=1`,
  domaine `.synco.one`.
- Ouvrir synco.one : la nav affiche « Ouvrir Synco ».
- Se déconnecter dans l'app : le cookie disparaît, le site réaffiche « Inscription » / « Se connecter ».
