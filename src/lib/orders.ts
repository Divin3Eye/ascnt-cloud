'use client';

import type { CartItem } from './cart';

export interface Order {
  id: string;
  createdAt: string;
  items: CartItem[];
  payment: 'online' | 'cod';
  total: number;
  pieces: number;
  name: string;
  city: string;
  state: string;
  pin: string;
  test: true; // every order is a test order until payments go live
}

const KEY = 'ascnt-orders';

export const newOrderId = () => {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  const buf = new Uint32Array(6);
  crypto.getRandomValues(buf);
  buf.forEach((n) => { s += alphabet[n % alphabet.length]; });
  return 'ASC-' + s;
};

export const orders = {
  all: (): Order[] => { try { return JSON.parse(localStorage.getItem(KEY) || '[]') as Order[]; } catch { return []; } },
  get: (id: string) => orders.all().find((o) => o.id === id) ?? null,
  save: (o: Order) => {
    try { localStorage.setItem(KEY, JSON.stringify([o, ...orders.all()].slice(0, 20))); } catch { /* ignore */ }
  },
};
