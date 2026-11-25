'use client';

import { useSyncExternalStore } from 'react';
import { designBySlug, isPhone, PRICES, priceOf, type Option } from './catalog';

export interface CartItem {
  slug: string;
  option: Option;
  phone?: string;
  qty: number;
}

const KEY = 'ascnt-cart';
const PHONE_KEY = 'ascnt-phone';
const EMPTY: CartItem[] = [];

let items: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

const read = (): CartItem[] => {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? (JSON.parse(raw) as CartItem[]) : [];
    // drop anything that no longer exists in the catalogue
    return parsed.filter((it) => designBySlug(it.slug) && it.qty > 0);
  } catch {
    return [];
  }
};
const ensure = () => {
  if (!loaded && typeof window !== 'undefined') { items = read(); loaded = true; }
};
const commit = (next: CartItem[]) => {
  items = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage blocked: the bag still works for this visit */ }
  listeners.forEach((l) => l());
};

export const itemKey = (it: Pick<CartItem, 'slug' | 'option' | 'phone'>) => `${it.slug}|${it.option}|${it.phone ?? ''}`;

export const cart = {
  get: () => { ensure(); return items; },
  subscribe: (l: () => void) => {
    listeners.add(l);
    const onStorage = (e: StorageEvent) => { if (e.key === KEY) { items = read(); listeners.forEach((x) => x()); } };
    window.addEventListener('storage', onStorage);
    return () => { listeners.delete(l); window.removeEventListener('storage', onStorage); };
  },
  add: (it: Omit<CartItem, 'qty'>, qty = 1) => {
    ensure();
    const k = itemKey(it);
    const found = items.find((x) => itemKey(x) === k);
    commit(found ? items.map((x) => (itemKey(x) === k ? { ...x, qty: Math.min(x.qty + qty, 10) } : x)) : [...items, { ...it, qty }]);
  },
  setQty: (k: string, qty: number) => {
    ensure();
    commit(qty <= 0 ? items.filter((x) => itemKey(x) !== k) : items.map((x) => (itemKey(x) === k ? { ...x, qty: Math.min(qty, 10) } : x)));
  },
  remove: (k: string) => { ensure(); commit(items.filter((x) => itemKey(x) !== k)); },
  /** turn a case into the matching set (adds the keychain at the set price) */
  makeSet: (k: string) => {
    ensure();
    const it = items.find((x) => itemKey(x) === k);
    if (!it) return;
    const rest = items.filter((x) => itemKey(x) !== k);
    commit(rest);
    cart.add({ slug: it.slug, option: 'set', phone: it.phone }, it.qty);
  },
  clear: () => commit([]),
};

export function useCart() {
  return useSyncExternalStore(cart.subscribe, cart.get, () => EMPTY);
}

export const totals = (list: CartItem[]) => {
  const pieces = list.reduce((n, it) => n + it.qty, 0);
  const online = list.reduce((n, it) => n + priceOf(it.option) * it.qty, 0);
  const cod = online + pieces * PRICES.codExtraPerPiece;
  const setSavings = list.reduce((n, it) => n + (it.option === 'set' ? (PRICES.setCompareAt - PRICES.set) * it.qty : 0), 0);
  return { pieces, online, cod, setSavings };
};

// the phone model a shopper picked last: chosen once, then used everywhere (header chip, cards, product pages)
const phoneListeners = new Set<() => void>();
const readPhone = (): string | null => {
  try { const v = localStorage.getItem(PHONE_KEY); return isPhone(v) ? v : null; } catch { return null; }
};
export const savedPhone = {
  get: readPhone,
  set: (name: string) => {
    if (!isPhone(name)) return;
    try { localStorage.setItem(PHONE_KEY, name); } catch { /* ignore */ }
    phoneListeners.forEach((l) => l());
  },
  subscribe: (l: () => void) => {
    phoneListeners.add(l);
    const onStorage = (e: StorageEvent) => { if (e.key === PHONE_KEY) l(); };
    window.addEventListener('storage', onStorage);
    return () => { phoneListeners.delete(l); window.removeEventListener('storage', onStorage); };
  },
};

/** The saved phone model (null until the shopper picks one). */
export function usePhone() {
  return useSyncExternalStore(savedPhone.subscribe, readPhone, () => null);
}
