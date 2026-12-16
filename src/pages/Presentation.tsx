import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import mockupHtml from '../sections/presentation/app-mockup.html?raw';
import '../sections/presentation/presentation.css';

/**
 * Page « Présentation » : scrollytelling.
 * Le mock-up de l'application (à gauche) se construit au fil du défilement, piloté par la
 * variable CSS --p (progression en « blocs » de texte). Chaque élément du mock-up porte
 * --s (début) / --e (fin) et s'anime via les classes .sx-* de presentation.css.
 */

const steps = [
  {
    kicker: '01 / 06 · Workspace',
    title: 'Espaces de travail par projets',
    text: 'Organisez vos projets par espaces étanches. Chaque workspace regroupe un projets toutes les discusions et ressources dont il a besoin.',
  },
  {
    kicker: '02 / 06 · Modules',
    title: 'Synco selon vos besoins',
    text: 'Centralisez votre agent IA, vos tâches, vos fichiers et le suivi de vos projets au même endroit, selon vos besoins.',
  },
{
    kicker: '03 / 06 · Salons',
    title: 'Discussions textuelles et audio en direct',
    text: 'Structurez vos échanges par canaux thématiques, qu’il s’agisse de salons textuels fluides ou de salons vocaux instantanés. Tous reste chiffré, nous ne voyons rien.',
  },
  {
    kicker: '04 / 06 · Membres actifs',
    title: 'Gestion fine des accès et des rôles',
    text: 'Maîtrisez vos équipes grâce à des permissions hiérarchisé. Suivez la présence en direct, attribuez des rôles sur mesure et sécurisez chaque niveau d’accès.',
  },
  {
    kicker: '05 / 06 · Messages privés',
    title: 'Messagerie directe confidentielle',
    text: 'Échangez en un-à-un ou en petits comités en dehors des salons d’équipe. Vos messages privés profitent de la même exigence cryptographique pour une confidentialité absolue.',
  },
  {
    kicker: '06 / 06 · Tableau de bord',
    title: 'Une page, votre activité',
    text: 'Pilotez votre activité d’un coup d’œil. Interrogez l’agent IA intégré et sécurisé pour synthétiser vos flux, retrouver une info clé et garder une longueur d’avance.',
  },
];

const SCREEN_W = 1440;
const SCREEN_H = 900;
/** À partir de cette largeur (lg), scène et texte sont côte à côte. */
const DESKTOP_QUERY = '(min-width: 1024px)';

/**
 * Retard du mock-up sur le texte, en blocs. Chaque étape du mock-up commence vers i − 0,09 alors
 * qu'un texte centré n'entre à l'écran que vers i + 0,13 : sans retard, l'élément se construisait
 * 200 à 300 px avant que son titre soit visible. Le retard monte progressivement entre p = 0,5 et
 * 0,9, pour que l'étape 01 reste construite telle quelle à l'arrivée sur la page (p ≈ 0,3).
 */
const MOCKUP_LAG = 0.2;
const mockupP = (p: number) => p - MOCKUP_LAG * Math.max(0, Math.min(1, (p - 0.5) / 0.4));

/**
 * Progression minimale du mock-up une fois la page mesurée : fin de l'étape 01 (son dernier élément
 * finit à 0,513). L'étape 01 s'arrête en haut de la page, où p ne vaut que 0,02 (tablette) à 0,4
 * (écran 1080 px), et il est même négatif sous lg (le texte commence sous la scène : −0,15 sur
 * tablette, −0,3 sur téléphone) : sans ce plancher, elle restait figée à moitié construite, voire
 * vide. Le plancher ne s'applique qu'une fois la page mesurée : au premier rendu p = −1, donc
 * l'étape 01 se construit quand même à l'arrivée, avec son étalement.
 */
const STEP1_BUILT = 0.52;
const stageP = (p: number, measured: boolean) => (measured ? Math.max(STEP1_BUILT, mockupP(p)) : mockupP(p));

/**
 * Défilement magnétique : la page s'aimante sur chaque étape (scroll-snap obligatoire sur <html>,
 * actif seulement sur cette page). Point d'arrêt de l'étape i (i ≥ 1) : p = i + SNAP_AT, moment
 * où son mock-up a fini de se construire (étape du mock-up ≈ i + 0,5 une fois le retard déduit)
 * et où son texte est encore affiché (il s'efface à partir de i + 0,82). L'étape 01 s'arrête en
 * haut de la page, et un dernier point en bas de la section libère l'accès au pied de page.
 */
const SNAP_AT = 0.7;

type Vars = CSSProperties & Record<`--${string}`, string | number>;

export default function Presentation() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const textColRef = useRef<HTMLDivElement>(null);
  const firstBlockRef = useRef<HTMLDivElement>(null);
  // Textes des étapes 01 à 05 (sticky en haut du mock-up).
  const headTextRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastTextRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState({ measured: false, p: -1, scale: 0.62, top: 24, lead: 0, headTop: 0, tailTop: 0, tailPad: 0 });
  // Positions des points d'aimantation, relatives au haut de la colonne de texte (px).
  const [snaps, setSnaps] = useState<number[]>([]);

  // Aimantation activée seulement une fois les points des étapes en place : activée avant, le seul
  // point présent (bas de section) attirait la page tout en bas dès l'arrivée, et le navigateur y
  // restait accroché quand les autres points apparaissaient.
  const snapReady = snaps.length > 0;
  useEffect(() => {
    if (!snapReady) return;
    const root = document.documentElement;
    root.style.scrollSnapType = 'y mandatory';
    return () => {
      root.style.scrollSnapType = '';
    };
  }, [snapReady]);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const sec = sectionRef.current;
      const stage = stageRef.current;
      if (!sec || !stage) return;
      const vh = window.innerHeight;
      // Sous lg, la scène reste fixée en haut au-dessus du texte : elle ne doit pas dépasser la moitié
      // de l'écran (téléphone à l'horizontale), sinon le texte qui défile dessous n'est jamais visible.
      const oneColumn = !window.matchMedia(DESKTOP_QUERY).matches;
      // Sur mobile, la nav fixe occupe le haut de l'écran : tout se cale dans la hauteur restante,
      // sous elle. Sur ordinateur, la nav défile avec la page.
      const nav = oneColumn
        ? parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-offset')) || 0
        : 0;
      const avail = vh - nav;
      const maxH = (oneColumn ? avail * 0.5 : avail - 32) - 24;
      const scale = Math.max(0.2, Math.min(stage.clientWidth / SCREEN_W, maxH / SCREEN_H));
      const stageH = SCREEN_H * scale + 24;
      const top = nav + Math.max(16, Math.round((Math.min(avail, 1000) - stageH) / 2));
      // Le sticky descend la scène dès l'arrivée (top > position naturelle sous le header) :
      // le premier texte reçoit ce même retrait pour démarrer au niveau du haut du mock-up.
      const secTop = sec.getBoundingClientRect().top + window.scrollY;
      const lead = oneColumn ? 0 : Math.max(0, Math.round(top - secTop));
      // Blocs 01 à 05 : leur texte, en haut du bloc, reste sticky (aligné sur le haut du mock-up en
      // deux colonnes, juste sous la scène en une colonne) jusqu'à ce que la fin du bloc le pousse.
      // Pas de sticky si un texte ne tient pas sous la scène (téléphone à l'horizontale).
      const headH = Math.max(0, ...headTextRefs.current.map((el) => el?.offsetHeight ?? 0));
      const pin = oneColumn ? nav + stage.offsetHeight + 24 : top + 12;
      const headTop = pin + headH <= vh - 16 ? pin : 0;
      // Dernier bloc : son texte devient sticky, aligné sur le haut du mock-up (même règle que le
      // premier bloc : 12 px = py-3 de la scène), et le bloc reçoit sous lui un espace (tailPad) tel
      // que texte et scène se décrochent au même moment. Sans ça, le texte continuait de monter
      // pendant que la scène restait fixe, puis repartait avec elle, trop haut.
      const textH = lastTextRef.current?.offsetHeight ?? 0;
      const room = Math.round(stageH - 12 - textH);
      const tail = !oneColumn && room >= 40;
      const tailTop = tail ? top + 12 : 0;
      const tailPad = tail ? room : 0;
      const bh = firstBlockRef.current?.offsetHeight ?? vh;
      // Référence = haut de la colonne de texte. En deux colonnes c'est le haut de la section ; en une
      // colonne, le texte commence sous la scène, et mesurer depuis la section décalait tout de ~0,27.
      const ref = textColRef.current ?? sec;
      const refTop = ref.getBoundingClientRect().top;
      // p = i + SNAP_AT quand le haut de la colonne est à 0,55·vh − (i + SNAP_AT)·bh dans l'écran.
      const next = steps.map((_, i) =>
        Math.round(i === 0 ? -(refTop + window.scrollY) : (i + SNAP_AT) * bh - vh * 0.55),
      );
      setSnaps((s) => (s.length === next.length && s.every((v, k) => v === next[k]) ? s : next));
      let p = (vh * 0.55 - refTop) / Math.max(1, bh);
      p = Math.max(-1, Math.min(7, Math.round(p * 200) / 200));
      setView((s) =>
        !s.measured ||
        p !== s.p ||
        Math.abs(scale - s.scale) > 0.001 ||
        top !== s.top ||
        lead !== s.lead ||
        headTop !== s.headTop ||
        tailTop !== s.tailTop ||
        tailPad !== s.tailPad
          ? { measured: true, p, scale, top, lead, headTop, tailTop, tailPad }
          : s,
      );
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    measure();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="visite"
      ref={sectionRef}
      style={{ '--p': view.p } as Vars}
      className="mx-auto box-border flex max-w-[1440px] flex-wrap items-start gap-x-14 px-4 pb-[min(18vh,160px)] sm:px-8"
    >
      <h1 className="sr-only">Présentation de Synco</h1>

      {/* Scène : l'application qui se construit */}
      <div
        ref={stageRef}
        className="stage sticky z-[2] flex w-full min-w-0 flex-col gap-3.5 bg-bg py-3 lg:w-auto lg:flex-[999_1_600px]"
        style={{ top: view.top, '--p': stageP(view.p, view.measured) } as Vars}
        aria-hidden="true"
      >
        {/* Largeur = celle de l'application réduite : centrée quand la hauteur limite l'échelle. */}
        <div
          className="relative mx-auto max-w-full"
          style={{ width: Math.round(SCREEN_W * view.scale), height: Math.round(SCREEN_H * view.scale) }}
        >
          <div
            className="sx sx-fade absolute top-0 left-0"
            style={{ '--s': -0.45, width: SCREEN_W, height: SCREEN_H, zoom: view.scale } as Vars}
            dangerouslySetInnerHTML={{ __html: mockupHtml }}
          />
        </div>
      </div>

      {/* Titres qui défilent */}
      {/* Sous lg (1024 px) : une seule colonne, le texte défile sous la scène. */}
      <div ref={textColRef} className="relative w-full min-w-0 max-w-[440px] lg:w-auto lg:flex-[1_1_300px]">
        {/* Points d'aimantation du défilement (un par étape) */}
        {snaps.map((top, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 h-px w-px"
            style={{ top, scrollSnapAlign: 'start', scrollSnapStop: 'always' }}
          />
        ))}
        {steps.map((s, i) => {
          const first = i === 0;
          const last = i === steps.length - 1;
          // Début à i − 0,25 : le texte suivant part à i + 0,75, juste après l'arrêt (i + SNAP_AT). Le
          // premier part à −1 : sous lg, p vaut jusqu'à −0,3 en haut de page, il doit déjà être affiché.
          const vars: Vars = { '--s': first ? -1 : i - 0.25, '--d': 0.25 };
          if (!last) vars['--e'] = i + 0.82;
          // Blocs 01 à 05 : texte en haut du bloc, aligné sur le haut du mock-up. En deux colonnes, le
          // retrait du premier = décalage du sticky (view.lead) + py-3 de la scène.
          const align = last ? 'justify-center py-10' : 'justify-start pt-6 pb-10 lg:pt-3';
          if (first && view.lead > 0) vars.paddingTop = view.lead + 12;
          const head = !last && view.headTop > 0;
          const tail = last && view.tailPad > 0;
          // Même retrait en haut qu'en bas : le texte reste centré comme ceux des étapes 02 à 05, donc
          // il arrive au même moment de son étape (le seul padding du bas le faisait remonter).
          if (tail) {
            vars.paddingTop = Math.max(40, view.tailPad);
            vars.paddingBottom = view.tailPad;
          }
          const sticky = head || tail;
          const stickyTop = head ? view.headTop : view.tailTop;
          return (
            <div
              key={s.kicker}
              ref={first ? firstBlockRef : undefined}
              className={`scrolly-block sx sx-up box-border flex flex-col ${align}`}
              style={vars}
            >
              <div
                ref={
                  last
                    ? lastTextRef
                    : (el) => {
                        headTextRefs.current[i] = el;
                      }
                }
                className={`flex flex-col gap-3.5 sm:gap-[18px] ${sticky ? 'sticky' : ''}`}
                style={sticky ? { top: stickyTop } : undefined}
              >
                <p className="m-0 font-mono text-[13px] text-accent">{s.kicker}</p>
                <h2 className="m-0 font-display text-[30px] leading-[1.05] font-bold tracking-[-0.03em] sm:text-[44px]">{s.title}</h2>
                <p className="m-0 text-[15px] leading-[1.65] text-[#b4b4bc] sm:text-[17px]">{s.text}</p>
                {last && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Link
                      to="/#tarif"
                      className="inline-flex min-h-12 items-center bg-accent px-[22px] text-[15px] font-semibold text-ink hover:text-ink hover:brightness-110"
                    >
                      Voir les tarifs
                    </Link>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Dernier point : bas de la section, pour atteindre le pied de page malgré l'aimantation. */}
      {snapReady && <span aria-hidden="true" className="h-px w-full" style={{ scrollSnapAlign: 'start' }} />}
    </section>
  );
}
