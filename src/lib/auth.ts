// Connexion et inscription via Keycloak (keycloak-js).
//
// Parcours : le bouton appelle login() / register() → Keycloak (auth.silvercore.fr) →
// retour sur la page /connexion du site, qui termine l'échange du code (PKCE) puis envoie
// l'utilisateur sur l'application. L'app retrouve la session Keycloak (SSO) sans redemander
// le mot de passe.
//
// Côté Keycloak, le client doit autoriser, en « Valid redirect URIs », l'adresse
// <origine du site>/connexion (prod et http://localhost:3000/connexion en dev)
// et l'origine du site en « Web origins » (échange du code en CORS).

import type Keycloak from 'keycloak-js';

// Config Keycloak lue dans les fichiers d'environnement de Vite :
//   .env             → `bun run dev` (realm de dev)
//   .env.production  → `bun run build` (realm de prod, remplace les valeurs de .env)
//   .env.local       → surcharge locale facultative, non versionnée
// Le client est public (PKCE, sans secret) : ces valeurs ne sont pas sensibles.
export const keycloakConfig = {
  url: import.meta.env.VITE_KEYCLOAK_URL,
  realm: import.meta.env.VITE_KEYCLOAK_REALM,
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID,
};

/** Variables manquantes : la connexion échoue (repli sur l'app) avec un message clair dans la console. */
function checkConfig() {
  const missing = Object.entries({
    VITE_KEYCLOAK_URL: keycloakConfig.url,
    VITE_KEYCLOAK_REALM: keycloakConfig.realm,
    VITE_KEYCLOAK_CLIENT_ID: keycloakConfig.clientId,
  })
    .filter(([, v]) => !v)
    .map(([k]) => k);
  if (missing.length) throw new Error(`Config Keycloak incomplète : ${missing.join(', ')} (voir .env.example)`);
}

/** Application Synco : destination après la connexion, et lien de secours sans JavaScript. */
export const APP_URL = 'https://app.synco.one/';

/** Page du site où Keycloak renvoie après la connexion ou l'inscription. */
export const AUTH_CALLBACK_PATH = '/connexion';

let keycloak: Promise<Keycloak> | null = null;

/**
 * Instance unique, chargée à la demande (la librairie n'alourdit pas le premier chargement).
 * Mémorisée : init() traite le code de retour, il ne doit tourner qu'une fois.
 */
export function getKeycloak(): Promise<Keycloak> {
  keycloak ??= import('keycloak-js')
    .then(async ({ default: Keycloak }) => {
      checkConfig();
      const kc = new Keycloak(keycloakConfig);
      await kc.init({
        pkceMethod: 'S256',
        // Pas d'iframe de session : auth.silvercore.fr est un autre site, les navigateurs bloquent ses cookies.
        checkLoginIframe: false,
        // Code dans ?query plutôt que dans #fragment, pour ne pas gêner ScrollToHash.
        responseMode: 'query',
      });
      return kc;
    })
    .catch((err) => {
      keycloak = null; // permet de réessayer
      throw err;
    });
  return keycloak;
}

const redirectUri = () => window.location.origin + AUTH_CALLBACK_PATH;

/** Ouvre la page de connexion Keycloak. En cas d'échec (réseau…), envoie sur l'app. */
export async function login() {
  try {
    const kc = await getKeycloak();
    await kc.login({ redirectUri: redirectUri(), locale: 'fr' });
  } catch {
    window.location.assign(APP_URL);
  }
}

/** Ouvre la page d'inscription Keycloak. En cas d'échec (réseau…), envoie sur l'app. */
export async function register() {
  try {
    const kc = await getKeycloak();
    await kc.register({ redirectUri: redirectUri(), locale: 'fr' });
  } catch {
    window.location.assign(APP_URL);
  }
}
