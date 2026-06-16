import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <header style={{ position: 'relative', minHeight: '78vh', display: 'flex', alignItems: 'flex-end', overflow: 'hidden' }}>
        <Image src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=2000&h=1200&fit=crop&q=85"
          alt="Baker at work" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(27,21,18,0.4), rgba(27,21,18,0.9))' }} />
        <div className="wrap" style={{ position: 'relative', paddingBottom: 'clamp(48px,7vw,96px)', paddingTop: '140px' }}>
          <p className="eyebrow fade-up" style={{ color: 'var(--honey-lite)', marginBottom: '24px' }}>Since 2010</p>
          <h1 className="t-display fade-up delay" style={{ color: 'var(--on-dark)' }}>
            A small room,<br /><span className="italic honey">a warm oven.</span>
          </h1>
        </div>
      </header>

      {/* Lead */}
      <section className="section wrap-narrow" style={{ textAlign: 'center' }}>
        <div className="reveal">
          <div style={{ width: '1px', height: '52px', background: 'var(--honey)', margin: '0 auto 40px' }} />
          <p className="t-lead">
            Miel began as a single deck oven in a borrowed kitchen, baking enough
            loaves for a handful of neighbours. Fifteen years later the recipes are
            the same — <span className="italic clay">we&apos;ve just made a little more room.</span>
          </p>
        </div>
      </section>

      {/* Story split */}
      <section className="split" style={{ minHeight: '84vh' }}>
        <div className="media clip-reveal reveal" style={{ minHeight: '460px' }}>
          <Image src="https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=1100&h=1300&fit=crop&q=85"
            alt="Founder" fill sizes="50vw" style={{ objectFit: 'cover' }} />
        </div>
        <div className="dark" style={{ display: 'flex', alignItems: 'center', padding: 'clamp(48px,7vw,104px)' }}>
          <div className="reveal" style={{ maxWidth: '460px' }}>
            <p className="eyebrow" style={{ marginBottom: '24px' }}>The founder</p>
            <h2 className="t-h1" style={{ marginBottom: '26px' }}>Marie<br /><span className="italic honey">Laurent.</span></h2>
            <p className="body-text" style={{ marginBottom: '20px' }}>
              Trained in Lyon, Marie learned bread the long way — by hand, by feel,
              and by getting it wrong until it was right. She still shapes the first
              batch of levain herself every morning.
            </p>
            <p className="body-text">
              “A loaf remembers how you treated it,” she likes to say. “So we&apos;re
              never in a hurry.”
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section deep">
        <div className="wrap">
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '64px' }}>
            <p className="eyebrow no-rule" style={{ justifyContent: 'center', marginBottom: '18px' }}>What we hold to</p>
            <h2 className="t-h1">Small batch, <span className="italic clay">no compromise.</span></h2>
          </div>
          <div className="grid-3" style={{ gridAutoRows: 'auto' }}>
            {[
              { n: '01', t: 'Local & organic', d: 'Flour milled within a hundred miles, dairy and fruit from farms we know by name.' },
              { n: '02', t: 'Nothing wasted', d: 'Day-old bread goes to the shelter down the road. Scraps are composted. Packaging returns to earth.' },
              { n: '03', t: 'Made by people', d: 'No machines shaping loaves here. Every croissant is folded by a pair of hands you can meet.' },
            ].map((v, i) => (
              <div key={v.n} className={`reveal reveal-d${i + 1}`}>
                <p className="serif" style={{ fontSize: '3.4rem', fontWeight: 350, color: 'var(--honey)', lineHeight: 1, marginBottom: '18px' }}>{v.n}</p>
                <div style={{ width: '34px', height: '1px', background: 'var(--line)', marginBottom: '22px' }} />
                <h3 className="t-h3" style={{ marginBottom: '14px' }}>{v.t}</h3>
                <p className="body-text">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section wrap">
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '56px' }}>
          <p className="eyebrow no-rule" style={{ justifyContent: 'center', marginBottom: '18px' }}>The hands</p>
          <h2 className="t-h1">Meet the bakers</h2>
        </div>
        <div className="grid-3" style={{ gridAutoRows: 'auto' }}>
          {[
            { name: 'Marie Laurent', role: 'Founder & Head Baker', img: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=700&h=850&fit=crop&q=85' },
            { name: 'James Chen', role: 'Pastry Chef', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=700&h=850&fit=crop&q=85' },
            { name: 'Sofia Rossi', role: 'Cake Artist', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=700&h=850&fit=crop&q=85' },
          ].map((m, i) => (
            <div key={m.name} className={`reveal reveal-d${i + 1}`}>
              <div className="media media-round" style={{ aspectRatio: '4/5', marginBottom: '20px' }}>
                <Image src={m.img} alt={m.name} fill sizes="33vw" style={{ objectFit: 'cover' }} />
              </div>
              <h3 className="t-h3">{m.name}</h3>
              <p className="eyebrow no-rule" style={{ marginTop: '8px' }}>{m.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm dark" style={{ textAlign: 'center' }}>
        <div className="wrap-narrow reveal">
          <div style={{ width: '1px', height: '46px', background: 'var(--honey)', margin: '0 auto 36px' }} />
          <h2 className="t-h1" style={{ color: 'var(--on-dark)', marginBottom: '30px' }}>Come taste for yourself.</h2>
          <Link href="/shop" className="btn btn-honey">Visit the bakehouse</Link>
        </div>
      </section>
    </div>
  );
}
