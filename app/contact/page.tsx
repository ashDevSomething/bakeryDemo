'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="dark" style={{ minHeight: '100vh' }}>
      <header style={{ paddingTop: 'clamp(140px,16vw,200px)', paddingBottom: 'clamp(40px,5vw,72px)' }}>
        <div className="wrap">
          <p className="eyebrow" style={{ marginBottom: '24px' }}>Come say hello</p>
          <h1 className="t-display" style={{ color: 'var(--on-dark)' }}>Visit us</h1>
        </div>
      </header>

      <section style={{ paddingBottom: 'clamp(72px,10vw,140px)' }}>
        <div className="wrap" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(40px,6vw,96px)' }} >
          {/* Info */}
          <div className="reveal contact-col">
            <div style={{ width: '34px', height: '1px', background: 'var(--honey)', marginBottom: '40px' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              {[
                { label: 'Address', value: '14 Mill Lane\nThe Old Granary, NY 10001' },
                { label: 'Telephone', value: '+1 (555) 248-1190' },
                { label: 'Email', value: 'hello@miel.bakery' },
                { label: 'Opening hours', value: 'Mon – Sat · 7am – 6pm\nSunday · 8am – 3pm' },
              ].map((it) => (
                <div key={it.label}>
                  <p className="eyebrow no-rule" style={{ marginBottom: '12px' }}>{it.label}</p>
                  <p className="serif" style={{ whiteSpace: 'pre-line', fontSize: '1.35rem', fontWeight: 360, lineHeight: 1.5, color: 'var(--on-dark)' }}>{it.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="reveal reveal-d1 contact-col">
            {sent ? (
              <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '20px', minHeight: '340px' }}>
                <div style={{ width: '1px', height: '46px', background: 'var(--honey)' }} />
                <h3 className="t-h2 italic" style={{ color: 'var(--on-dark)' }}>Thank you</h3>
                <p className="body-text">We&apos;ll be in touch within a day.</p>
                <button onClick={() => { setSent(false); setForm({ name: '', email: '', message: '' }); }} className="btn btn-line" style={{ marginTop: '8px' }}>Send another</button>
              </div>
            ) : (
              <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                <div className="field">
                  <label>Name</label>
                  <input required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} placeholder="Your name" />
                </div>
                <div className="field">
                  <label>Email</label>
                  <input type="email" required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} placeholder="you@example.com" />
                </div>
                <div className="field">
                  <label>Message</label>
                  <textarea required rows={4} value={form.message} onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))} placeholder="Tell us about your order or occasion…" />
                </div>
                <button type="submit" className="btn btn-honey" style={{ alignSelf: 'flex-start', marginTop: '4px' }}>Send message</button>
              </form>
            )}
          </div>
        </div>
      </section>

      <style>{`@media (max-width: 860px){ .contact-col + .contact-col, section .wrap{ } } @media (max-width:860px){ section > .wrap{ grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
