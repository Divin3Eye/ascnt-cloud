'use client';

import { useEffect, useState } from 'react';
import { isPhone } from '@/lib/catalog';
import { savedPhone } from '@/lib/cart';
import { openFinder } from '@/lib/ui';

/** "Showing Drop 01 for your iPhone 15" note on the shop page (from the URL, or the phone picked earlier). */
export default function PhoneNote({ phone }: { phone: string | null }) {
  const [name, setName] = useState<string | null>(phone);
  useEffect(() => {
    if (phone) { savedPhone.set(phone); setName(phone); return; }
    const saved = savedPhone.get();
    setName(isPhone(saved) ? saved : null);
  }, [phone]);

  return (
    <div className="phone-note">
      {name ? (
        <p>Every design below is printed for your <b>{name}</b>. Keychains fit any phone.</p>
      ) : (
        <p>Every design is made for your exact model. <b>Tell us your phone</b> and we’ll remember it.</p>
      )}
      <button type="button" onClick={() => openFinder()}>{name ? 'Change phone' : 'Find my phone'}</button>
    </div>
  );
}
