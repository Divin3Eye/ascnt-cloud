'use client';

import { useEffect, useRef, useState } from 'react';
import { EVT, openCart, type ToastDetail } from '@/lib/ui';

export default function Toast() {
  const [detail, setDetail] = useState<ToastDetail>({ message: '' });
  const [show, setShow] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<ToastDetail>).detail;
      setDetail(d);
      setShow(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setShow(false), d.action ? 4200 : 2800);
    };
    window.addEventListener(EVT.toast, on);
    return () => { window.removeEventListener(EVT.toast, on); clearTimeout(timer.current); };
  }, []);

  return (
    <div className={`toast${show ? ' show' : ''}${detail.action ? ' has-action' : ''}`} role="status" aria-live="polite">
      <span>{detail.message}</span>
      {detail.action === 'bag' && (
        <button type="button" tabIndex={show ? 0 : -1} onClick={() => { setShow(false); openCart(); }}>View bag</button>
      )}
    </div>
  );
}
