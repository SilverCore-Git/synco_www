import type { MouseEvent, ReactNode } from 'react';
import { APP_URL, login, register } from '../lib/auth';

/**
 * Bouton « Se connecter » / « Inscription » : un simple clic passe par Keycloak (keycloak-js).
 * Reste un vrai lien vers l'app, pour le clic molette, Ctrl/Cmd+clic ou sans JavaScript.
 */
export default function AuthLink({
  action,
  className = '',
  onClick,
  children,
}: {
  action: 'login' | 'register';
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const handle = (ev: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    ev.preventDefault();
    void (action === 'login' ? login() : register());
  };
  return (
    <a href={APP_URL} onClick={handle} className={className}>
      {children}
    </a>
  );
}
