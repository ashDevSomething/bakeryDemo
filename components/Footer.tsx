import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="dark" style={{ borderTop: '1px solid var(--line-dark)' }}>
      <div className="wrap" style={{ paddingTop: 'clamp(64px,8vw,110px)', paddingBottom: '40px' }}>
        {/* Top */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr', gap: 'clamp(32px,5vw,72px)', alignItems: 'start' }} className="footer-grid">
          <div>
            <Link href="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'baseline', gap: '8px', marginBottom: '24px' }}>
              <span className="serif" style={{ fontWeight: 500, fontSize: '2.2rem', color: 'var(--on-dark)' }}>Miel</span>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--honey)', transform: 'translateY(-3px)' }} />
            </Link>
            <p className="body-text" style={{ maxWidth: '34ch' }}>
              A small artisan bakehouse. Bread, pastry and cake made by hand and
              baked fresh before the sun comes up.
            </p>
          </div>

          <div>
            <p className="eyebrow no-rule" style={{ marginBottom: '22px' }}>Explore</p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[['/', 'Home'], ['/shop', 'Bakehouse'], ['/about', 'Our Story'], ['/contact', 'Visit']].map(([h, l]) => (
                <li key={h}><Link href={h} style={{ textDecoration: 'none', color: 'var(--on-dark-mut)', fontSize: '14px', fontFamily: 'var(--sans)' }}>{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow no-rule" style={{ marginBottom: '22px' }}>Find us</p>
            <p className="body-text" style={{ lineHeight: 1.9 }}>
              14 Mill Lane<br />The Old Granary, NY<br /><br />Mon–Sat · 7–6<br />Sun · 8–3
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ marginTop: 'clamp(48px,6vw,80px)', paddingTop: '28px', borderTop: '1px solid var(--line-dark)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
          <p style={{ fontSize: '12px', color: 'var(--on-dark-mut)', fontFamily: 'var(--sans)' }}>© {new Date().getFullYear()} Miel Bakehouse. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Instagram', 'Pinterest', 'Journal'].map((s) => (
              <a key={s} href="#" style={{ fontSize: '12px', color: 'var(--on-dark-mut)', textDecoration: 'none', fontFamily: 'var(--sans)' }}>{s}</a>
            ))}
          </div>
        </div>
      </div>

      <style>{`@media (max-width:760px){ .footer-grid{ grid-template-columns: 1fr 1fr !important; } }`}</style>
    </footer>
  );
}
