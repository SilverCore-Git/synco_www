import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CONTACT_ENABLED, mainNav } from '../data/site';
import { APP_URL, hasSession } from '../lib/auth';
import AuthLink from './AuthLink';
import ContactLink from './ContactLink';

const navText = 'font-display text-xl font-medium';

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const { pathname, hash } = useLocation();
  // Session ouverte dans l'app (cookie synco_session) : « Ouvrir Synco » remplace les deux boutons.
  const [loggedIn, setLoggedIn] = useState(hasSession);

  // Re-test au retour sur l'onglet ou depuis le cache (ex. après une déconnexion dans l'app).
  useEffect(() => {
    const refresh = () => setLoggedIn(hasSession());
    window.addEventListener('pageshow', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.removeEventListener('pageshow', refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  // Le menu se ferme à chaque navigation (lien, bouton retour du navigateur…).
  useEffect(() => setOpen(false), [pathname, hash]);

  // Menu ouvert : Échap le ferme, la page derrière ne défile plus.
  useEffect(() => {
    if (!open) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setOpen(false);
    };
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    // Sur mobile, la nav reste fixée en haut ; sur ordinateur, elle défile avec la page.
    <header className="sticky top-0 z-50 shrink-0 border-b border-line bg-bg lg:relative">
      <nav
        aria-label="Navigation principale"
        className="relative z-10 flex min-h-[74px] w-full items-stretch justify-between bg-bg"
      >
        {/* Entre 1024 et 1280 px, espacements resserrés pour que la nav tienne sur une ligne. */}
        <div className="flex items-center gap-6 pl-4 sm:pl-8 xl:gap-10">
          <Link to="/#accueil" aria-label="Synco — accueil" className="flex items-center py-2 pr-6" onClick={close}>
            <img src="/brand/logo.webp" alt="Synco" className="block h-[30px] w-auto" />
          </Link>
          <div className="hidden flex-wrap items-center gap-x-7 gap-y-2 lg:flex xl:gap-x-10">
            {mainNav.map((item) => (
              <NavItem key={item.to} to={item.to} label={item.label} />
            ))}
          </div>
        </div>

        <div className="flex items-stretch">
          {/* Sous 1024 px, ces boutons (« Inscription » / « Se connecter », ou « Ouvrir Synco ») passent dans le menu déroulant. */}
          {loggedIn ? (
            <a
              href={APP_URL}
              className="hidden items-center bg-accent px-5 font-display xl:px-6 text-xl font-semibold text-ink hover:text-ink hover:brightness-110 lg:flex"
            >
              Ouvrir Synco
            </a>
          ) : (
            <>
              <AuthLink action="register" className={`hidden items-center px-5 lg:flex xl:px-7 ${navText}`}>
                Inscription
              </AuthLink>
              <AuthLink
                action="login"
                className="hidden items-center bg-accent px-5 font-display xl:px-6 text-xl font-semibold text-ink hover:text-ink hover:brightness-110 lg:flex"
              >
                Se connecter
              </AuthLink>
            </>
          )}
          <button
            type="button"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
            className="flex w-[64px] items-center justify-center border-0 bg-transparent text-fg lg:hidden"
          >
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <>
          {/* Fond assombri : le menu passe par-dessus la page, sans la faire descendre. */}
          <div aria-hidden="true" onClick={close} className="fixed inset-0 bg-black/60 lg:hidden" />
          <div
            id="menu-mobile"
            className="absolute inset-x-0 top-full z-10 flex max-h-[calc(100dvh-75px)] flex-col overflow-y-auto border-b border-line-strong bg-bg px-4 pb-5 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.6)] sm:px-8 lg:hidden"
          >
            {mainNav.map((item) => (
              <NavItem key={item.to} to={item.to} label={item.label} onClick={close} block />
            ))}
            {loggedIn ? (
              <a
                href={APP_URL}
                onClick={close}
                className="mt-5 flex min-h-12 items-center justify-center bg-accent font-display text-lg font-semibold text-ink hover:text-ink hover:brightness-110"
              >
                Ouvrir Synco
              </a>
            ) : (
              <div className="mt-5 grid grid-cols-2 gap-3">
                <AuthLink
                  action="register"
                  onClick={close}
                  className="flex min-h-12 items-center justify-center border border-line-strong font-display text-lg font-medium"
                >
                  Inscription
                </AuthLink>
                <AuthLink
                  action="login"
                  onClick={close}
                  className="flex min-h-12 items-center justify-center bg-accent font-display text-lg font-semibold text-ink hover:text-ink hover:brightness-110"
                >
                  Se connecter
                </AuthLink>
              </div>
            )}
          </div>
        </>
      )}
    </header>
  );
}

function NavItem({
  to,
  label,
  onClick,
  block,
}: {
  to: string;
  label: string;
  onClick?: () => void;
  block?: boolean;
}) {
  const isPage = !to.includes('#');
  const cls = `${navText} py-3 ${block ? 'border-b border-line' : ''}`;
  // Contact désactivé : lien grisé non cliquable. Activé, c'est une page comme les autres.
  if (to === '/contact' && !CONTACT_ENABLED) {
    return <ContactLink className={cls}>{label}</ContactLink>;
  }
  if (isPage) {
    return (
      <NavLink to={to} onClick={onClick} className={({ isActive }) => `${cls} ${isActive ? 'text-accent' : ''}`}>
        {label}
      </NavLink>
    );
  }
  return (
    <Link to={to} onClick={onClick} className={cls}>
      {label}
    </Link>
  );
}
