import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { APP_URL, getKeycloak, login } from '../lib/auth';

/**
 * Page de retour Keycloak (/connexion) : termine la connexion puis envoie sur l'application.
 * Affiche un message si la connexion a échoué ou a été annulée.
 */
export default function Connexion() {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    getKeycloak()
      .then((kc) => {
        if (kc.authenticated) window.location.replace(APP_URL);
        else setFailed(true);
      })
      .catch(() => setFailed(true));
  }, []);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-bg px-4 text-center text-fg">
      <img src="/brand/logo.webp" alt="Synco" className="block h-[30px] w-auto" />
      {failed ? (
        <>
          <p className="m-0 text-muted">La connexion n’a pas abouti.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => void login()}
              className="flex min-h-12 cursor-pointer items-center justify-center border-0 bg-accent px-6 font-display text-lg font-semibold text-ink hover:brightness-110"
            >
              Réessayer
            </button>
            <Link
              to="/"
              className="flex min-h-12 items-center justify-center border border-line-strong px-6 font-display text-lg font-medium"
            >
              Retour au site
            </Link>
          </div>
        </>
      ) : (
        <p className="m-0 text-muted" aria-live="polite">
          Connexion en cours…
        </p>
      )}
    </main>
  );
}
