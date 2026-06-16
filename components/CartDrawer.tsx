'use client';

import { useCart } from '@/context/CartContext';
import Image from 'next/image';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100, pointerEvents: open ? 'auto' : 'none' }}>
      {/* Backdrop */}
      <div onClick={onClose}
        style={{ position: 'absolute', inset: 0, background: 'rgba(27,21,18,0.55)', backdropFilter: 'blur(3px)', opacity: open ? 1 : 0, transition: 'opacity .5s var(--ease)' }} />

      {/* Drawer */}
      <aside
        style={{
          position: 'absolute', top: 0, right: 0, height: '100%',
          width: '100%', maxWidth: '440px', background: 'var(--bone)',
          display: 'flex', flexDirection: 'column',
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform .55s var(--ease)', boxShadow: '-30px 0 60px -30px rgba(27,21,18,0.5)',
        }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', padding: '32px 32px 24px', borderBottom: '1px solid var(--line-soft)' }}>
          <div>
            <h2 className="t-h3">Your basket</h2>
            <p className="eyebrow no-rule" style={{ marginTop: '8px' }}>{items.length} item{items.length !== 1 ? 's' : ''}</p>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', padding: '6px' }} aria-label="Close">
            <svg width="20" height="20" fill="none" stroke="var(--ink)" strokeWidth="1.5" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px 32px' }}>
          {items.length === 0 ? (
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: '16px' }}>
              <div style={{ width: '1px', height: '46px', background: 'var(--honey)' }} />
              <h3 className="t-h3 italic">Still empty</h3>
              <p className="body-text">The counter is full and warm.</p>
              <button onClick={onClose} className="btn btn-line" style={{ marginTop: '8px' }}>Visit the bakehouse</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {items.map((item) => (
                <div key={item.id} style={{ display: 'flex', gap: '16px', paddingBottom: '24px', borderBottom: '1px solid var(--line-soft)' }}>
                  <div className="media media-round" style={{ width: '80px', height: '80px', flexShrink: 0 }}>
                    <Image src={item.image} alt={item.name} fill sizes="80px" style={{ objectFit: 'cover' }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p className="serif" style={{ fontSize: '1.05rem', fontWeight: 450, lineHeight: 1.2, color: 'var(--ink)' }}>{item.name}</p>
                    <p className="eyebrow no-rule" style={{ marginTop: '4px' }}>{item.category}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '14px' }}>
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid var(--line)', background: 'transparent', color: 'var(--ink)', fontFamily: 'var(--sans)', fontSize: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                      <span style={{ fontFamily: 'var(--sans)', fontSize: '14px', minWidth: '18px', textAlign: 'center' }}>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid var(--line)', background: 'transparent', color: 'var(--ink)', fontFamily: 'var(--sans)', fontSize: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                    <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', padding: '2px' }} aria-label="Remove">
                      <svg width="14" height="14" fill="none" stroke="var(--muted-2)" strokeWidth="1.6" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                    </button>
                    <span className="serif" style={{ fontSize: '1.05rem', color: 'var(--ink)' }}>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ padding: '24px 32px 30px', borderTop: '1px solid var(--line-soft)' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '20px' }}>
              <span className="eyebrow no-rule">Subtotal</span>
              <span className="serif" style={{ fontSize: '2rem', color: 'var(--ink)' }}>${totalPrice.toFixed(2)}</span>
            </div>
            <button className="btn btn-solid" style={{ width: '100%', justifyContent: 'center', marginBottom: '10px' }}>Proceed to checkout</button>
            <button onClick={clearCart} className="link-underline" style={{ width: '100%', justifyContent: 'center', color: 'var(--muted)', paddingTop: '10px' }}>Clear basket</button>
          </div>
        )}
      </aside>
    </div>
  );
}
