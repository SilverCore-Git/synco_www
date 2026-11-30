/// <reference types="vite/client" />

// Variables d'environnement du site : voir .env.example.
interface ImportMetaEnv {
  /** Serveur Keycloak, ex. https://auth.silvercore.fr */
  readonly VITE_KEYCLOAK_URL: string;
  /** Realm : Synco_dev (dev) ou Synco (prod). */
  readonly VITE_KEYCLOAK_REALM: string;
  /** Client public du site, ex. synco_www */
  readonly VITE_KEYCLOAK_CLIENT_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
