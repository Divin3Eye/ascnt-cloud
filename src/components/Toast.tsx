'use client';

import { useEffect, useRef, useState } from 'react';
import { EVT } from '@/lib/ui';

export default function Toast() {
  const [msg, setMsg] = useState('');
  const [show, setShow] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const on = (e: Event) => {
      setMsg((e as CustomEvent<string>).detail);
      setShow(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setShow(false), 2800);
    };
    window.addEventListener(EVT.toast, on);
    return () => { window.removeEventListener(EVT.toast, on); clearTimeout(timer.current); };
  }, []);

  return <div className={`toast${show ? ' show' : ''}`} role="status" aria-live="polite">{msg}</div>;
}
