'use client';
import { useEffect } from 'react';

export default function CursorTracker() {
  useEffect(() => {
    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0, raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    };
    const tick = () => {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      raf = requestAnimationFrame(tick);
    };
    tick();

    // Event delegation — works for current AND future interactive elements
    const isInteractive = (t: EventTarget | null) =>
      t instanceof Element && t.closest('a, button, input, textarea, [role="button"]');

    const onOver = (e: MouseEvent) => {
      if (isInteractive(e.target)) { dot.classList.add('hovered'); ring.classList.add('hovered'); }
    };
    const onOut = (e: MouseEvent) => {
      if (isInteractive(e.target)) { dot.classList.remove('hovered'); ring.classList.remove('hovered'); }
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div id="cursor-dot" className="cursor-dot" />
      <div id="cursor-ring" className="cursor-ring" />
    </>
  );
}
