'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import CartDrawer from './CartDrawer';

const LINKS = [
  ['/', 'Home'],
  ['/shop', 'Bakehouse'],
  ['/about', 'Our Story'],
  ['/contact', 'Visit'],
];

export default function Navbar() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = pathname === '/';
  const transparent = isHome && !scrolled;

  useEffect(() => {
    const onScroll = () => {
      // On the home page, stay transparent over the whole dark hero sequence and
      // only turn solid once the first light section reaches the nav.
      if (isHome) {
        const trigger = document.getElementById('nav-trigger');
        if (trigger) { setScrolled(trigger.getBoundingClientRect().top <= 80); return; }
      }
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  const fg = transparent ? 'var(--on-dark)' : 'var(--ink)';

  return (
    <>
      <header
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 60,
          background: transparent ? 'transparent' : 'rgba(242,236,224,0.86)',
          backdropFilter: transparent ? 'none' : 'blur(14px)',
          borderBottom: transparent ? '1px solid transparent' : '1px solid var(--line-soft)',
          transition: 'background .5s var(--ease), border-color .5s var(--ease)',
        }}>
        <nav className="wrap" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '76px' }}>
          {/* Logo */}
          <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            <span className="serif" style={{ fontWeight: 500, fontSize: '1.7rem', letterSpacing: '0.02em', color: fg, transition: 'color .5s var(--ease)' }}>
              Miel
            </span>
            <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--honey)', transform: 'translateY(-2px)' }} />
          </Link>

          {/* Desktop links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '38px' }} className="nav-links">
            {LINKS.map(([href, label]) => {
              const active = pathname === href;
              return (
                <Link key={href} href={href}
                  style={{
                    fontFamily: 'var(--sans)', fontWeight: 500, fontSize: '13px',
                    letterSpacing: '0.04em', textDecoration: 'none',
                    color: active ? 'var(--honey)' : fg, opacity: active ? 1 : 0.85,
                    transition: 'color .4s var(--ease), opacity .4s var(--ease)',
                  }}>
                  {label}
                </Link>
              );
            })}
          </div>

          {/* Right */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <button onClick={() => setCartOpen(true)}
              style={{ position: 'relative', background: 'none', border: 'none', padding: '6px', display: 'flex' }}
              aria-label="Open cart">
              <svg width="21" height="21" fill="none" stroke={fg} strokeWidth="1.4" viewBox="0 0 24 24" style={{ transition: 'stroke .5s var(--ease)' }}>
                <path d="M6 2.5 3.5 7v12.5A1.5 1.5 0 0 0 5 21h14a1.5 1.5 0 0 0 1.5-1.5V7L18 2.5z" />
                <path d="M3.5 7h17M15.5 10.5a3.5 3.5 0 0 1-7 0" />
              </svg>
              {totalItems > 0 && (
                <span style={{
                  position: 'absolute', top: '-2px', right: '-3px',
                  minWidth: '17px', height: '17px', padding: '0 4px',
                  borderRadius: '100px', background: 'var(--honey)', color: 'var(--espresso)',
                  fontSize: '10px', fontWeight: 700, fontFamily: 'var(--sans)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{totalItems}</span>
              )}
            </button>

            <button className="nav-burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu"
              style={{ display: 'none', background: 'none', border: 'none', padding: '6px' }}>
              <svg width="22" height="22" fill="none" stroke={fg} strokeWidth="1.4" viewBox="0 0 24 24">
                {menuOpen
                  ? <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
                  : <><line x1="3" y1="8" x2="21" y2="8" /><line x1="3" y1="16" x2="21" y2="16" /></>}
              </svg>
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="dark" style={{ padding: '24px var(--gutter) 36px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {LINKS.map(([href, label]) => (
              <Link key={href} href={href} onClick={() => setMenuOpen(false)}
                className="serif"
                style={{ fontSize: '1.8rem', fontWeight: 400, padding: '10px 0', textDecoration: 'none', color: pathname === href ? 'var(--honey-lite)' : 'var(--on-dark)' }}>
                {label}
              </Link>
            ))}
          </div>
        )}
      </header>

      <style>{`
        @media (max-width: 860px) {
          .nav-links { display: none !important; }
          .nav-burger { display: flex !important; }
        }
      `}</style>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
