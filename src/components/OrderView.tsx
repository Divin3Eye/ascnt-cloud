'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { designBySlug, inr, OPTION_LABEL, priceOf } from '@/lib/catalog';
import { itemKey } from '@/lib/cart';
import { orders, type Order } from '@/lib/orders';

export default function OrderView({ id }: { id: string }) {
  const [order, setOrder] = useState<Order | null | undefined>(undefined);
  useEffect(() => setOrder(orders.get(id)), [id]);

  if (order === undefined) return <div className="wrap" style={{ minHeight: '60vh' }} />;
  if (!order) {
    return (
      <div className="wrap nf">
        <h1>Order not found</h1>
        <p>Test orders are only kept in the browser that placed them.</p>
        <Link className="btn btn-lime" href="/shop">Back to the shop</Link>
      </div>
    );
  }

  return (
    <div className="wrap" style={{ paddingTop: 40 }}>
      <div className="order-card">
        <p className="order-id">Order {order.id}</p>
        <h1>Thank you, {order.name.split(' ')[0]}.</h1>
        <p className="order-test"><b>Test order.</b> No payment was taken and nothing will be printed or shipped. Once payments go live, this page will show the real confirmation.</p>
        <dl className="order-meta">
          <div><dt>Total</dt><dd>{inr(order.total)}</dd></div>
          <div><dt>Payment</dt><dd>{order.payment === 'online' ? 'Online' : 'Cash on delivery'}</dd></div>
          <div><dt>Deliver to</dt><dd>{order.city}, {order.state} {order.pin}</dd></div>
        </dl>
        <ul className="co-lines">
          {order.items.map((it) => {
            const d = designBySlug(it.slug);
            if (!d) return null;
            return (
              <li key={itemKey(it)}>
                <span className="mini" style={{ ['--c' as string]: d.tint }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.option === 'keychain' ? d.kcImg! : d.caseImg} alt="" />
                </span>
                <span>{d.name} × {it.qty}<small>{OPTION_LABEL[it.option]}{it.phone ? ` · ${it.phone}` : ''}</small></span>
                <span className="p">{inr(priceOf(it.option) * it.qty)}</span>
              </li>
            );
          })}
        </ul>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link className="btn btn-lime" href="/shop">Keep shopping</Link>
          <Link className="btn btn-ghost" href="/shipping-returns">Shipping and returns</Link>
        </div>
      </div>
    </div>
  );
}
