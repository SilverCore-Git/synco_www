import { useEffect, useState } from 'react';
import { ArrowUpIcon } from './icons';

/** Bouton carré (angles droits) « retour en haut », affiché après un écran de défilement.
 *  Design : canvas Artifacts « Synco — Back to top ». */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  /** Remontée animée à la main (requestAnimationFrame) plutôt que `behavior: 'smooth'`,
   *  que le navigateur ignore quand les animations système sont désactivées. */
  const toTop = () => {
    const start = window.scrollY;
    if (start <= 0) return;
    // Durée proportionnelle à la distance, bornée entre 450 et 900 ms.
    const duration = Math.min(900, Math.max(450, start * 0.25));
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
    const t0 = performance.now();
    let frame = 0;

    // L'utilisateur reprend la main (molette, tactile, clavier) : on arrête l'animation.
    const cancel = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('wheel', cancel);
      window.removeEventListener('touchstart', cancel);
      window.removeEventListener('keydown', cancel);
    };
    window.addEventListener('wheel', cancel, { passive: true });
    window.addEventListener('touchstart', cancel, { passive: true });
    window.addEventListener('keydown', cancel);

    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      // 'instant' : sinon le `scroll-behavior: smooth` du CSS relancerait un défilement à chaque image.
      window.scrollTo({ top: start * (1 - ease(t)), behavior: 'instant' });
      if (t < 1) frame = requestAnimationFrame(step);
      else cancel();
    };
    frame = requestAnimationFrame(step);
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Retour en haut de page"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed right-5 bottom-5 z-40 flex size-11 items-center justify-center border border-line-strong bg-bg text-fg-soft transition-[opacity,translate,color,border-color] duration-200 hover:text-accent motion-reduce:transition-none lg:right-8 lg:bottom-8 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
      }`}
    >
      <ArrowUpIcon />
    </button>
  );
}
