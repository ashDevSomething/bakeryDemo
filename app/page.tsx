import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function HomePage() {
  const featured = [products[5], products[9], products[10]]; // sourdough, croissant, macarons
  const signature = products[5];

  return (
    <div>
      {/* ── HERO ─────────────────────────────────────────── */}
      <section style={{ position: 'relative', minHeight: '100svh', display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <Image
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=2000&h=1300&fit=crop&q=85"
          alt="Fresh sourdough" fill priority sizes="100vw"
          style={{ objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(27,21,18,0.55) 0%, rgba(27,21,18,0.18) 32%, rgba(27,21,18,0.45) 70%, rgba(27,21,18,0.92) 100%)' }} />

        <div className="wrap" style={{ position: 'relative', paddingBottom: 'clamp(48px, 7vw, 96px)', paddingTop: '140px', width: '100%' }}>
          <p className="eyebrow fade-up" style={{ color: 'var(--honey-lite)', marginBottom: '28px' }}>
            Artisan bakehouse · Est. 2010
          </p>

          <h1 className="t-display" style={{ color: 'var(--on-dark)', maxWidth: '15ch' }}>
            <span className="rise-mask"><span className="rise rise-1">Baked</span></span>
            <span className="rise-mask"><span className="rise rise-2">before</span></span>
            <span className="rise-mask"><span className="rise rise-3 italic honey">the sun.</span></span>
          </h1>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '32px', marginTop: '44px' }}>
            <p className="body-text fade-up delay" style={{ color: 'rgba(242,236,224,0.78)', maxWidth: '40ch' }}>
              A small bakehouse where bread, pastry and cake are made by hand —
              slow-fermented, seasonal, and never the same loaf twice.
            </p>
            <div className="fade-up delay" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Link href="/shop" className="btn btn-honey btn-arrow">
                Explore the bakehouse
                <span className="btn-arrow"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>
              </Link>
              <Link href="/about" className="btn btn-line">Our story</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ──────────────────────────────────────── */}
      <div className="dark marquee" style={{ paddingBlock: '22px', borderBottom: '1px solid var(--line-dark)' }}>
        <div className="marquee-track">
          {[0, 1].map((g) => (
            <span key={g} className="marquee-item" style={{ color: 'var(--on-dark)' }}>
              Wild-yeast sourdough <span className="marquee-star">✦</span>
              Cultured-butter croissants <span className="marquee-star">✦</span>
              Seasonal fruit tarts <span className="marquee-star">✦</span>
              Hand-piped macarons <span className="marquee-star">✦</span>
              Baked fresh at dawn <span className="marquee-star">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── STATEMENT ────────────────────────────────────── */}
      <section className="section wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1.4fr)', gap: 'clamp(32px,6vw,96px)', alignItems: 'start' }} className="statement-grid">
          <div className="reveal">
            <p className="eyebrow" style={{ marginBottom: '20px' }}>The philosophy</p>
            <p className="body-text measure">
              No shortcuts, no improvers, no rush. Just flour, water, salt and time —
              and the patience to let each one do its work.
            </p>
          </div>
          <h2 className="t-h1 reveal reveal-d1">
            We believe the best things are made slowly, by hand, and <span className="italic clay">shared while warm.</span>
          </h2>
        </div>
      </section>

      {/* ── SIGNATURE SELECTION ──────────────────────────── */}
      <section className="section-sm deep">
        <div className="wrap">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '24px', marginBottom: '52px', flexWrap: 'wrap' }}>
            <div className="reveal">
              <p className="eyebrow" style={{ marginBottom: '18px' }}>This morning&apos;s counter</p>
              <h2 className="t-h2">The signature selection</h2>
            </div>
            <Link href="/shop" className="link-underline reveal reveal-d1">
              View the full bakehouse
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </Link>
          </div>
          <div className="grid-3">
            {featured.map((p, i) => (
              <div key={p.id} className={`reveal reveal-d${i + 1}`}><ProductCard product={p} /></div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SIGNATURE FEATURE (split) ────────────────────── */}
      <section className="split" style={{ minHeight: '92vh' }}>
        <div className="media clip-reveal reveal" style={{ minHeight: '480px' }}>
          <Image src="https://images.unsplash.com/photo-1556471013-0001958d2f12?w=1100&h=1300&fit=crop&q=85"
            alt={signature.name} fill sizes="50vw" style={{ objectFit: 'cover' }} />
        </div>
        <div className="dark" style={{ display: 'flex', alignItems: 'center', padding: 'clamp(48px,7vw,104px)' }}>
          <div className="reveal" style={{ maxWidth: '460px' }}>
            <p className="eyebrow" style={{ marginBottom: '24px' }}>Loaf of the house</p>
            <h2 className="t-h1" style={{ marginBottom: '26px' }}>The Levain<br /><span className="italic honey">Sourdough.</span></h2>
            <p className="body-text" style={{ marginBottom: '20px' }}>
              Built on a starter we&apos;ve kept alive since the first day we opened.
              Thirty-six hours of cold fermentation give it a deep, faintly sour crumb
              and a crust that sings when you cut it.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '28px', marginTop: '36px' }}>
              <span className="serif" style={{ fontSize: '1.7rem', color: 'var(--on-dark)' }}>${signature.price.toFixed(2)}</span>
              <Link href="/shop" className="btn btn-line">Add to your basket</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE CRAFT (steps) ────────────────────────────── */}
      <section className="section wrap">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '64px' }}>
          <p className="eyebrow no-rule" style={{ marginBottom: '18px', justifyContent: 'center' }}>How it&apos;s made</p>
          <h2 className="t-h1">Three things, done <span className="italic clay">properly.</span></h2>
        </div>
        <div className="grid-3" style={{ gridAutoRows: 'auto' }}>
          {[
            { n: '01', t: 'The starter', d: 'Each day begins by feeding the levain — a living culture, refreshed by hand, that gives our bread its character.' },
            { n: '02', t: 'The wait', d: 'Doughs rest and ferment overnight in the cold. Time is the only ingredient we can&apos;t buy more of.' },
            { n: '03', t: 'The bake', d: 'Loaded into a stone hearth before dawn, so the counter is full and warm the moment the door opens.' },
          ].map((s, i) => (
            <div key={s.n} className={`reveal reveal-d${i + 1}`}>
              <p className="serif" style={{ fontSize: '3.6rem', fontWeight: 350, color: 'var(--honey)', lineHeight: 1, marginBottom: '20px' }}>{s.n}</p>
              <div style={{ width: '34px', height: '1px', background: 'var(--line)', marginBottom: '22px' }} />
              <h3 className="t-h3" style={{ marginBottom: '14px' }}>{s.t}</h3>
              <p className="body-text" dangerouslySetInnerHTML={{ __html: s.d }} />
            </div>
          ))}
        </div>
      </section>

      {/* ── CATEGORY GALLERY ─────────────────────────────── */}
      <section className="section-sm deep">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: '44px' }}>
            <p className="eyebrow" style={{ marginBottom: '18px' }}>Browse by craft</p>
            <h2 className="t-h2">Find your favourite</h2>
          </div>
          <div className="grid-4">
            {[
              { label: 'Bread', img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=750&fit=crop&q=80' },
              { label: 'Viennoiserie', img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=750&fit=crop&q=80' },
              { label: 'Pastry', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=750&fit=crop&q=80' },
              { label: 'Cake', img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&h=750&fit=crop&q=80' },
            ].map((c, i) => (
              <Link key={c.label} href="/shop" className={`media media-round reveal reveal-d${i + 1}`}
                style={{ aspectRatio: '4/5', display: 'block', textDecoration: 'none' }}>
                <Image src={c.img} alt={c.label} fill sizes="25vw" style={{ objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(27,21,18,0.78), transparent 55%)' }} />
                <div style={{ position: 'absolute', left: '20px', bottom: '18px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span className="serif" style={{ fontSize: '1.5rem', color: 'var(--on-dark)' }}>{c.label}</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--honey-lite)" strokeWidth="1.6"><path d="M7 17 17 7M9 7h8v8" /></svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTE ────────────────────────────────────────── */}
      <section className="section dark">
        <div className="wrap-narrow reveal" style={{ textAlign: 'center' }}>
          <span className="serif honey" style={{ fontSize: '3rem', lineHeight: 1, display: 'block', marginBottom: '12px' }}>“</span>
          <p className="t-lead" style={{ color: 'var(--on-dark)' }}>
            The kind of bakery you build a Saturday morning around. The croissants alone
            are worth the trip — and then you taste the bread.
          </p>
          <p className="eyebrow no-rule" style={{ justifyContent: 'center', marginTop: '34px' }}>The City Table — Food &amp; Travel</p>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="section wrap">
        <div className="reveal" style={{ position: 'relative', borderRadius: '10px', overflow: 'hidden', padding: 'clamp(56px,8vw,120px) clamp(28px,6vw,90px)', textAlign: 'center' }}>
          <Image src="https://images.unsplash.com/photo-1568254183919-78a4f43a2877?w=1600&h=900&fit=crop&q=85"
            alt="Bakery counter" fill sizes="100vw" style={{ objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(27,21,18,0.66)' }} />
          <div style={{ position: 'relative' }}>
            <h2 className="t-h1" style={{ color: 'var(--on-dark)', marginBottom: '24px' }}>Come in while it&apos;s warm.</h2>
            <p className="body-text" style={{ color: 'rgba(242,236,224,0.8)', margin: '0 auto 38px', maxWidth: '46ch' }}>
              Open Monday to Saturday from 7am. Sunday from 8. We bake until we sell out —
              so the early risers get the best of it.
            </p>
            <Link href="/contact" className="btn btn-honey">Plan your visit</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
