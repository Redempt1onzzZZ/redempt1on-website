import { useEffect } from 'react';
import { flushSync } from 'react-dom';
import './motion.css';

const motionOK = () => window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches;

export function switchPalette(event, apply) {
  if (!motionOK() || !document.startViewTransition) {
    apply();
    return;
  }
  const button = event.currentTarget.getBoundingClientRect();
  const x = button.left + button.width / 2;
  const y = button.top + button.height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  const root = document.documentElement;
  root.style.setProperty('--z-origin', `${x}px ${y}px`);
  root.style.setProperty('--z-radius', `${radius}px`);
  document.startViewTransition(() => flushSync(apply));
}

// Measure before and after React reuses keyed rows. Long moves fade near their destination.
export function arrangePapers(change) {
  if (!motionOK() || !Element.prototype.animate) {
    change();
    return;
  }
  const rows = () => [...document.querySelectorAll('.zane .paper')];
  const old = new Map(rows().map((row) => [row, row.getBoundingClientRect().top]));
  flushSync(change);
  rows().forEach((row, i) => {
    const prior = old.get(row);
    const delta = prior === undefined ? 14 : prior - row.getBoundingClientRect().top;
    if (!delta) return;
    const distance = Math.min(72, Math.max(-72, delta));
    row.animate(
      [
        {
          transform: `translateY(${distance}px)`,
          opacity: prior === undefined ? 0 : 0.32,
        },
        { transform: 'translateY(0)', opacity: 1 },
      ],
      {
        duration: 340,
        delay: Math.min(i, 6) * 24,
        fill: 'backwards',
        easing: 'cubic-bezier(.2,.8,.24,1)',
      },
    );
  });
}

export function useMotion() {
  useEffect(() => {
    const page = document.querySelector('.zane');
    if (!page) return undefined;
    const photo = page.querySelector('.portrait');
    const track = page.querySelector('.z-nav');
    const tilt = (e) => {
      if (!motionOK() || e.pointerType !== 'mouse') return;
      const rect = photo.getBoundingClientRect();
      const tx = (e.clientX - rect.left) / rect.width - 0.5;
      const ty = (e.clientY - rect.top) / rect.height - 0.5;
      photo.style.setProperty('--tilt-x', `${-ty * 9}deg`);
      photo.style.setProperty('--tilt-y', `${tx * 9}deg`);
    };
    const rest = () => {
      photo.style.removeProperty('--tilt-x');
      photo.style.removeProperty('--tilt-y');
    };
    const progress = () => {
      const total = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      track.style.setProperty('--read', Math.min(1, Math.max(0, window.scrollY / total)));
    };
    const size = window.ResizeObserver ? new ResizeObserver(progress) : null;
    size?.observe(page);
    progress();
    window.addEventListener('scroll', progress, { passive: true });
    photo.addEventListener('pointermove', tilt);
    photo.addEventListener('pointerleave', rest);
    return () => {
      window.removeEventListener('scroll', progress);
      photo.removeEventListener('pointermove', tilt);
      photo.removeEventListener('pointerleave', rest);
      size?.disconnect();
    };
  }, []);
}
