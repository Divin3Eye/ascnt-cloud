'use client';

// Small app-wide signals, so plain DOM code (the landing page) and React components can talk.
export const EVT = {
  toast: 'ascnt:toast',
  finder: 'ascnt:finder',
  cart: 'ascnt:cart',
  navigate: 'ascnt:navigate',
} as const;

export const toast = (message: string) => window.dispatchEvent(new CustomEvent(EVT.toast, { detail: message }));
export const openFinder = (query = '') => window.dispatchEvent(new CustomEvent(EVT.finder, { detail: query }));
export const openCart = () => window.dispatchEvent(new CustomEvent(EVT.cart));
export const navigate = (href: string) => window.dispatchEvent(new CustomEvent(EVT.navigate, { detail: href }));
