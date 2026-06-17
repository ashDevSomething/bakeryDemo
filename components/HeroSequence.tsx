'use client';

import { useEffect, useRef, useState } from 'react';

const FRAME_COUNT = 120;
const frameSrc = (i: number) => `/sequence/${String(i + 1).padStart(3, '0')}.webp`;

/** Fraction of the scroll track over which the frames play (rest is hand-off). */
const PLAY_END = 0.82;
/** Fraction at which the blur/fade hand-off begins. */
const FADE_START = 0.5;

export default function HeroSequence({ children }: { children: React.ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const images = useRef<HTMLImageElement[]>([]);
  const lastFrame = useRef(-1);
  const [ready, setReady] = useState(false);

  // Preload every frame
  useEffect(() => {
    let loaded = 0;
    const imgs: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = frameSrc(i);
      img.onload = () => {
        loaded++;
        if (loaded === 1) setReady(true); // first frame is enough to paint
      };
      imgs.push(img);
    }
    images.current = imgs;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const track = trackRef.current;
    const sticky = stickyRef.current;
    const overlay = overlayRef.current;
    if (!canvas || !track || !sticky) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Hero pieces choreographed during the hand-off
    const slideEls = overlay
      ? (Array.from(overlay.querySelectorAll('[data-hero]')) as HTMLElement[])
      : [];

    const sizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(sticky.clientWidth * dpr);
      canvas.height = Math.floor(sticky.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastFrame.current = -1; // force redraw
    };

    // Extra zoom beyond "cover" so there is a little vertical headroom to pan
    // through. Keep this small — higher values crop/zoom the image more.
    const PAN_ZOOM = 1.07;

    /**
     * Draw the frame with a vertical (top → bottom) pan.
     * panT: 0 = framing at the TOP of the image, 1 = framing at the BOTTOM.
     */
    const drawCover = (img: HTMLImageElement, panT: number) => {
      if (!img || !img.complete || img.naturalWidth === 0) return;
      const cw = sticky.clientWidth;
      const ch = sticky.clientHeight;
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = cw / ch;
      // base cover, then apply pan zoom
      let dw: number, dh: number;
      if (cr > ir) { dw = cw; dh = cw / ir; }
      else { dh = ch; dw = ch * ir; }
      dw *= PAN_ZOOM; dh *= PAN_ZOOM;
      const dx = (cw - dw) / 2; // keep horizontally centred
      // vertical travel: dy goes from 0 (show top) to (ch - dh) (show bottom)
      const t = Math.min(1, Math.max(0, panT));
      const dy = t * (ch - dh);
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    let raf = 0;
    const render = () => {
      raf = 0;
      const rect = track.getBoundingClientRect();
      const total = track.offsetHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, -rect.top / total));

      // frame + continuous vertical pan (top → bottom)
      const playP = Math.min(1, progress / PLAY_END);
      const frame = Math.min(FRAME_COUNT - 1, Math.floor(playP * (FRAME_COUNT - 1)));
      // redraw whenever the frame OR the pan position changes (pan is continuous)
      drawCover(images.current[frame], playP);
      lastFrame.current = frame;

      // blur + fade hand-off
      const fadeP = Math.min(1, Math.max(0, (progress - FADE_START) / (1 - FADE_START)));
      const blur = (fadeP * 16).toFixed(2);
      const scale = (1 + fadeP * 0.06).toFixed(4);
      canvas.style.filter = `blur(${blur}px)`;
      canvas.style.transform = `scale(${scale})`;
      canvas.style.opacity = String(1 - fadeP * 0.92);
      // Scroll choreography: text is shown (by the load intro) and stays put while
      // you read; once you scroll into the hand-off it disperses — headline to the
      // right, "the sun" to the left, subcopy zooms — blending with the blur/fade.
      const vw = window.innerWidth;
      if (fadeP > 0) {
        const eased = fadeP * fadeP; // ease-in so motion accelerates into the fade
        for (const el of slideEls) {
          const dir = el.dataset.hero;
          if (dir === 'right') el.style.transform = `translateX(${eased * vw * 0.7}px)`;
          else if (dir === 'left') el.style.transform = `translateX(${-eased * vw * 0.7}px)`;
          else if (dir === 'zoom') el.style.transform = `scale(${1 + fadeP * 0.5})`;
        }
      } else {
        // resting at the top — let the load intro hold its final position
        for (const el of slideEls) el.style.transform = '';
      }
      if (overlay) overlay.style.opacity = String(1 - Math.min(1, fadeP * 1.12));
    };

    const onScroll = () => { if (!raf) raf = requestAnimationFrame(render); };

    sizeCanvas();
    render();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => { sizeCanvas(); render(); });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ready]);

  return (
    <div ref={trackRef} style={{ position: 'relative', height: '320vh' }}>
      <div ref={stickyRef} style={{ position: 'sticky', top: 0, height: '100svh', overflow: 'hidden', background: 'var(--espresso)' }}>
        <canvas
          ref={canvasRef}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', willChange: 'filter, transform, opacity' }}
        />
        {/* warm legibility gradient */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(27,21,18,0.5) 0%, rgba(27,21,18,0.12) 32%, rgba(27,21,18,0.42) 70%, rgba(27,21,18,0.9) 100%)', pointerEvents: 'none' }} />
        {/* hero copy overlay */}
        <div ref={overlayRef} style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', willChange: 'opacity, transform' }}>
          {children}
        </div>
      </div>
    </div>
  );
}
