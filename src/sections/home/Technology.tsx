import type { ComponentType, SVGProps } from 'react';
import { ArrowRightIcon, ChatIcon, FileIcon, PlanningIcon, TasksIcon } from '../../components/icons';
import { links } from '../../data/site';

// Port de l'artboard « Technologie · V7 » du design « Synco — Section Technologie (refonte) ».

const encrypted: { label: string; Icon: ComponentType<SVGProps<SVGSVGElement>> }[] = [
  { label: 'Vos conversations', Icon: ChatIcon },
  { label: 'Vos fichiers', Icon: FileIcon },
  { label: 'Votre planning', Icon: PlanningIcon },
  { label: 'Vos tâches', Icon: TasksIcon },
];

const e2ee = [
  {
    title: 'Un cadenas réputé incassable',
    text: 'Vos données sont chiffrées avec l’AES-256-GCM, l’algorithme de chiffrement des banques et des services secrets.',
  },
  {
    title: 'Prêt pour l’ère quantique',
    text: 'Grâce à l’AES-256-GCM, nos chiffrements sont prêts et résisteront aux ordinateurs quantiques.',
  },
  {
    title: 'Vous seul avez la clé',
    text: 'Seuls vous et vos invités pouvez lire vos données. Nos serveurs n’en voient qu’un charabia illisible.',
  },
];

// Les trois blocs alternent titre / contenu sur deux colonnes, qui passent l'une sous l'autre en dessous de ~900 px.
const row = 'flex flex-wrap items-center gap-x-[clamp(48px,6vw,96px)] gap-y-10 sm:gap-y-12';
const titleCol = 'min-w-0 flex-[1_1_360px]';
const contentCol = 'min-w-0 max-w-[640px] flex-[1_1_480px]';
const heading =
  // Un cran sous le titre du hero (h1, 36 → 72 px) et au-dessus des h2 Tarif / Questions (48 px).
  'm-0 font-display text-[clamp(2rem,3vw+1rem,3.5rem)] leading-[1.05] font-bold tracking-[-0.03em] text-balance';
const card = 'box-border flex flex-col justify-between border border-line-strong p-4 sm:p-[clamp(16px,2vw,24px)]';
const cardTitle = 'm-0 font-display text-[clamp(17px,1.6vw,21px)] leading-[1.2] font-semibold tracking-[-0.01em]';

export default function Technology() {
  return (
    <section
      id="technologie"
      className="mx-auto box-border max-w-[1440px] scroll-mt-[calc(var(--nav-offset)+16px)] px-6 pt-16 pb-20 sm:px-16 sm:pt-24 sm:pb-28"
    >
      {/* 1. Tous vos éléments sont chiffrés : carrés à gauche, titre à droite (titre au-dessus sur mobile). */}
      <div className={`${row} mb-24 flex-wrap-reverse sm:mb-40`}>
        <div className={`${contentCol} grid grid-cols-2 gap-3 sm:gap-4`}>
          {encrypted.map(({ label, Icon }) => (
            <div key={label} className={`${card} aspect-[5/4]`}>
              <Icon className="h-7 w-7 sm:h-9 sm:w-9" />
              <p className="m-0 font-display text-[clamp(17px,1.6vw,22px)] font-semibold tracking-[-0.01em]">{label}</p>
            </div>
          ))}
        </div>
        <div className={titleCol}>
          <h2 className={heading}>
            <span className="text-accent">Tous</span> vos éléments sont <span className="text-accent">chiffrés</span>.
          </h2>
        </div>
      </div>

      {/* 2. Par quelle magie ? : titre à gauche, carrés E2EE à droite. */}
      <div className={`${row} mb-24 sm:mb-40`}>
        <div className={titleCol}>
          <h2 className={heading}>
            <span className="text-accent">Par</span>
            <br />
            quelle <span className="text-accent">magie</span> ?
            <br />
            Un chiffrement <span className="text-accent">E2EE</span>&nbsp;!
          </h2>
        </div>
        <div className={`${contentCol} grid grid-cols-1 gap-4 sm:grid-cols-2`}>
          {e2ee.map((item, i) => (
            <div key={item.title} className={`${card} min-h-[180px] gap-3 sm:aspect-[5/4] sm:min-h-0`}>
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className={`${cardTitle} mb-2`}>{item.title}</p>
                <p className="m-0 text-sm leading-[1.6] text-muted">{item.text}</p>
              </div>
            </div>
          ))}
          <div className={`${card} min-h-[180px] gap-3 sm:aspect-[5/4] sm:min-h-0`}>
            <span className="font-mono text-xs text-accent">04</span>
            <div>
              <p className={`${cardTitle} mb-2`}>Envie de voir sous le capot ?</p>
              <p className="m-0 mb-3 text-sm leading-[1.6] text-muted">
                Tout le fonctionnement est expliqué, étape par étape.
              </p>
              <a
                href={links.documentation}
                className="box-border inline-flex min-h-11 items-center gap-2 border border-line-strong px-3.5 text-[13px] font-medium"
              >
                Consulter la documentation
                <ArrowRightIcon />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 3. En conclusion : titre à gauche, texte à droite. */}
      <div className={row}>
        <div className={titleCol}>
          <h2 className={heading}>
            En&nbsp;<span className="text-accent">conclusion</span>
          </h2>
        </div>
        <div className={contentCol}>
          <p className="m-0 text-[clamp(17px,1.4vw,20px)] leading-[1.6] text-fg-soft">
            Vos conversations, vos fichiers, votre planning et vos tâches sont{' '}
            <span className="text-accent">illisibles par nos serveurs</span>. Ils ne sont déchiffrables que par vous et
            les personnes de votre salon ou de votre workspace, qui ont accès aux clés nécessaires.
          </p>
        </div>
      </div>
    </section>
  );
}
