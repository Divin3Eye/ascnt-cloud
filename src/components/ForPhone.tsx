'use client';

import { usePhone } from '@/lib/cart';

/** " · for iPhone 15" once the shopper has picked a phone (nothing before that). */
export default function ForPhone() {
  const phone = usePhone();
  return phone ? <> · for {phone}</> : null;
}
