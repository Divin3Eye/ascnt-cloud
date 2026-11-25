'use client';

import { useEffect } from 'react';
import { savedPhone, usePhone } from '@/lib/cart';
import { pickPhone } from '@/lib/ui';

/** "Showing Drop 01 for your iPhone 15" note on the shop page (from the URL, or the phone picked earlier). */
export default function PhoneNote({ phone: fromUrl }: { phone: string | null }) {
  const saved = usePhone();
  useEffect(() => { if (fromUrl) savedPhone.set(fromUrl); }, [fromUrl]);
  const name = saved ?? fromUrl;

  return (
    <div className="phone-note">
      {name ? (
        <p>Every case below is printed for your <b>{name}</b>. Keychains fit any phone.</p>
      ) : (
        <p>Every case is made for your exact model. <b>Pick your phone</b> and we’ll remember it.</p>
      )}
      <button type="button" onClick={() => pickPhone()}>{name ? 'Change phone' : 'Pick your phone'}</button>
    </div>
  );
}
