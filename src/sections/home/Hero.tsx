import { ArrowUpRightIcon } from '../../components/icons';
import { links } from '../../data/site';

// En attendant les logos partenaires (design « Synco — Colonne du hero », piste B).
const ecosystem = [
  { caption: 'La maison mère', name: 'Silvercore', href: links.silvercore },
  { caption: 'Nous sommes aussi', name: 'Silvertransfert', href: links.silvertransfert },
  { caption: 'Suivez les projets sur', name: 'GitHub', href: links.github },
];

const figures = [
  { fig: 'Fig. 1', value: 'E2EE', caption: 'Chiffrement de bout en bout' },
  { fig: 'Fig. 2', value: 'EU', caption: 'Soumis au RGPD' },
  { fig: 'Fig. 3', value: 'FR', caption: 'Hébergement en France' },
];

export default function Hero() {
  return (
    <section
      id="accueil"
      // Occupe toute la hauteur de l'écran, moins l'en-tête (74px + 1px de bordure).
      // Pleine largeur pour que les traits aillent d'un bord à l'autre, comme ceux de l'en-tête.
      // Au-delà de 1440 px, le contenu reste dans une grille de 1440 px centrée : la marge de
      // chaque côté vaut 50cqw - 720px (cqw = largeur de la section, sans la barre de défilement).
      className="@container flex min-h-[calc(100svh-75px)] scroll-mt-[calc(var(--nav-offset)+16px)] flex-wrap border-b border-line lg:flex-nowrap"
    >
      {/* Écosystème Silvercore */}
      <div
        role="group"
        aria-label="Écosystème Silvercore"
        // Masqué sur mobile (sous sm) : ces liens restent dans le pied de page.
        // De sm à lg : pleine largeur, sous le titre (jamais en colonne étroite à droite).
        // Au-delà de 1440 px : 360 px + la marge gauche. Seuil en rem (90rem = 1440 px), comme lg : avec des px,
        // Tailwind ne sait pas trier les deux et lg l'emporterait.
        className="order-2 hidden min-w-[240px] flex-[1_0_100%] sm:grid sm:grid-cols-3 lg:flex-[1_0_25%] border-t border-line lg:order-none lg:grid-cols-1 lg:grid-rows-[repeat(3,minmax(0,1fr))] lg:border-t-0 lg:border-r min-[90rem]:grow-0 min-[90rem]:basis-[calc(50cqw-360px)]"
      >
        {ecosystem.map((e) => (
          <a
            key={e.name}
            href={e.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[128px] flex-col justify-between gap-5 border-line p-6 not-last:border-b focus-visible:-outline-offset-2 sm:not-last:border-r sm:not-last:border-b-0 lg:not-last:border-r-0 lg:not-last:border-b xl:px-8 xl:py-7"
          >
            <span className="flex items-start justify-between gap-3 text-sm text-muted">
              {e.caption}
              <ArrowUpRightIcon className="h-5 w-5 shrink-0" />
            </span>
            <span className="font-display text-[28px] leading-[1.1] font-semibold tracking-[-0.02em] sm:text-[clamp(1.25rem,2.35vw,2.125rem)]">
              {e.name}
            </span>
          </a>
        ))}
      </div>

      {/* Titre + chiffres clés. Sur mobile (design « Synco — Hero mobile », version B) : chiffres en lignes,
          l'espace libre de l'écran est partagé entre le titre et ces lignes. */}
      <div className="grid min-w-[min(560px,100%)] flex-[1_1_75%] max-sm:flex max-sm:flex-col lg:grid-rows-[repeat(3,minmax(0,1fr))] min-[90rem]:basis-[calc(50cqw+360px)]">
        <div className="flex items-end border-b border-line px-6 pt-[clamp(48px,10svh,120px)] pb-[clamp(32px,6svh,72px)] max-sm:flex-[1_0_auto] max-sm:items-center max-sm:pt-12 max-sm:pb-12 sm:px-16 lg:row-span-2 min-[90rem]:pr-[calc(50cqw-720px+4rem)]">
          <h1 className="m-0 max-w-[820px] font-display text-[clamp(2.25rem,min(4vw,7svh)+1rem,4.5rem)] leading-[1.05] font-bold tracking-[-0.035em] text-balance hyphens-auto max-sm:text-[clamp(2.25rem,12.2vw,4.25rem)] max-sm:text-wrap max-sm:hyphens-none">
            La <span className="text-accent">collaboration</span> d’équipe sans compromis sur la{' '}
            <span className="text-accent">sécurité</span>.
          </h1>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(180px,100%),1fr))] content-start gap-8 px-16 pt-8 pb-16 max-sm:flex max-sm:flex-[1_0_auto] max-sm:flex-col max-sm:gap-0 max-sm:p-0 min-[90rem]:pr-[calc(50cqw-720px+4rem)]">
          {figures.map((f) => (
            <div
              key={f.fig}
              className="flex flex-col gap-3 border-line max-sm:grid max-sm:flex-[1_0_88px] max-sm:grid-cols-[120px_minmax(0,1fr)] max-sm:items-center max-sm:gap-0 max-sm:px-6 max-sm:not-last:border-b"
            >
              <span className="font-mono text-[11px] text-subtle max-sm:hidden">{f.fig}</span>
              <span className="font-display text-[40px] leading-none font-medium">{f.value}</span>
              <span className="text-[13px] text-muted max-sm:text-base max-sm:text-fg-soft">{f.caption}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
