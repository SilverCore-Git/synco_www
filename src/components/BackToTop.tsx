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

  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Retour en haut de page"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`fixed right-5 bottom-5 z-40 flex size-11 items-center justify-center border border-line-strong bg-bg text-fg-soft transition-[opacity,translate,color,border-color] duration-200 hover:border-accent hover:text-accent motion-reduce:transition-none lg:right-8 lg:bottom-8 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
      }`}
    >
      <ArrowUpIcon />
    </button>
  );
}
