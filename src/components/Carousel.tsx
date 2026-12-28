import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import Icon from './Icon';

type Props = {
  children: ReactNode;
  label: string;
  className?: string;
  gap?: string;
  arrows?: boolean;
  dots?: boolean;
  autoplay?: number;
  step?: 'page' | 'item';
};

export default function Carousel({ children, label, className = '', gap = 'gap-4 lg:gap-5', arrows = false, dots = true, autoplay = 0, step = 'page' }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [stopped, setStopped] = useState(false);

  const update = useCallback(() => {
    const t = track.current;
    if (!t) return;
    setPages(Math.max(1, Math.ceil((t.scrollWidth - 4) / t.clientWidth)));
    setPage(Math.round(t.scrollLeft / t.clientWidth));
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const move = useCallback((dir: 1 | -1) => {
    const t = track.current;
    if (!t?.firstElementChild) return;
    const atEnd = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4;
    if (dir === 1 && atEnd) return t.scrollTo({ left: 0, behavior: 'smooth' });
    if (dir === -1 && t.scrollLeft <= 0) return t.scrollTo({ left: t.scrollWidth, behavior: 'smooth' });
    const gapPx = parseFloat(getComputedStyle(t).columnGap) || 0;
    const width = step === 'item' ? (t.firstElementChild as HTMLElement).offsetWidth : t.clientWidth;
    t.scrollBy({ left: dir * (width + gapPx), behavior: 'smooth' });
  }, [step]);

  useEffect(() => {
    if (!autoplay || stopped || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => move(1), autoplay);
    return () => clearInterval(id);
  }, [autoplay, stopped, move]);

  const click = (fn: () => void) => () => { setStopped(true); fn(); };
  const arrow = 'absolute top-1/2 z-10 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-accent/80 text-white hover:bg-accent';

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className={`relative ${className}`} onPointerDown={() => setStopped(true)}>
      <div ref={track} onScroll={update} className={`flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${gap}`}>
        {children}
      </div>
      {arrows && pages > 1 && (
        <>
          <button type="button" aria-label="Previous" onClick={click(() => move(-1))} className={`${arrow} left-0`}><Icon name="chevron-left" className="size-4" /></button>
          <button type="button" aria-label="Next" onClick={click(() => move(1))} className={`${arrow} right-0`}><Icon name="chevron-right" className="size-4" /></button>
        </>
      )}
      {dots && pages > 1 && (
        <div className="mt-6 flex justify-center gap-2.5">
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} type="button" aria-label={`Page ${i + 1}`} onClick={click(() => track.current?.scrollTo({ left: i * track.current.clientWidth, behavior: 'smooth' }))} className={`size-2 rounded-full border border-accent ${page === i ? 'bg-accent' : ''}`} />
          ))}
        </div>
      )}
    </div>
  );
}
