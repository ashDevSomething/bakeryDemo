'use client';
import { useEffect, useState } from 'react';

export interface ToastMessage {
  id: number;
  text: string;
  sub?: string;
}

let toastListeners: ((t: ToastMessage) => void)[] = [];
let toastId = 0;

export function showToast(text: string, sub?: string) {
  const msg = { id: ++toastId, text, sub };
  toastListeners.forEach(fn => fn(msg));
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const handler = (t: ToastMessage) => {
      setToasts(prev => [...prev, t]);
      setTimeout(() => setToasts(prev => prev.filter(x => x.id !== t.id)), 3000);
    };
    toastListeners.push(handler);
    return () => { toastListeners = toastListeners.filter(fn => fn !== handler); };
  }, []);

  return (
    <div style={{ position: 'fixed', bottom: '28px', left: '50%', transform: 'translateX(-50%)', zIndex: 200, display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center', pointerEvents: 'none' }}>
      {toasts.map(t => (
        <div key={t.id}
          style={{
            background: 'var(--espresso)',
            color: 'var(--on-dark)',
            padding: '14px 22px',
            borderRadius: '100px',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            minWidth: '260px',
            boxShadow: '0 16px 40px -12px rgba(27,21,18,0.5)',
            animation: 'toastIn 0.45s cubic-bezier(0.16,1,0.3,1) forwards',
          }}>
          <span style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--honey)', color: 'var(--espresso)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6"><path d="M20 6 9 17l-5-5" /></svg>
          </span>
          <div>
            <p className="serif" style={{ fontSize: '15px', fontWeight: 450, margin: 0, lineHeight: 1.2 }}>{t.text}</p>
            {t.sub && <p style={{ fontFamily: 'var(--sans)', fontSize: '11px', opacity: 0.6, margin: '2px 0 0', letterSpacing: '0.04em' }}>{t.sub}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}
