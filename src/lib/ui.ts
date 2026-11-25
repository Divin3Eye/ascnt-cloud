'use client';

// Small app-wide signals, so plain DOM code (the landing page) and React components can talk.
export const EVT = {
  toast: 'ascnt:toast',
  phone: 'ascnt:phone',
  cart: 'ascnt:cart',
  navigate: 'ascnt:navigate',
} as const;

export interface ToastDetail { message: string; action?: 'bag' }

export const toast = (message: string, action?: ToastDetail['action']) =>
  window.dispatchEvent(new CustomEvent<ToastDetail>(EVT.toast, { detail: { message, action } }));

/** Gentle add feedback: a toast with a "View bag" button. The drawer only opens if the shopper asks. */
export const added = (what: string) => toast(`Added · ${what}`, 'bag');

/**
 * Open the phone sheet (brand → model). Resolves with the model picked, or null if the sheet was closed.
 * The pick is saved with savedPhone, so every page and card updates.
 */
export const pickPhone = () =>
  new Promise<string | null>((resolve) => window.dispatchEvent(new CustomEvent(EVT.phone, { detail: resolve })));

export const openCart = () => window.dispatchEvent(new CustomEvent(EVT.cart));
export const navigate = (href: string) => window.dispatchEvent(new CustomEvent(EVT.navigate, { detail: href }));
