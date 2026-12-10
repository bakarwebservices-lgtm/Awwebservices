'use client';

/**
 * COD profit per shipped order, after returns. Same method as /blog/real-profit-per-order-cod:
 * delivered = price - product - packaging - delivery - ad
 * returned  = -(packaging + delivery + return delivery + ad)   (stock comes back)
 * per shipped order = (1 - r) * delivered + r * returned
 * Defaults are that post's example numbers, not data.
 */
import React, { useState } from 'react';

const FIELDS = [
  { k: 'price', label: 'Selling price', def: 3000 },
  { k: 'product', label: 'Product cost', def: 1200 },
  { k: 'pack', label: 'Packaging', def: 80 },
  { k: 'ship', label: 'Delivery out (incl. COD fee)', def: 250 },
  { k: 'back', label: 'Return delivery', def: 250 },
  { k: 'ad', label: 'Ad cost per order', def: 450 },
] as const;
type Key = (typeof FIELDS)[number]['k'];

const rs = (n: number) => (n < 0 ? '−' : '') + 'Rs ' + Math.round(Math.abs(n)).toLocaleString('en-PK');

export default function ProfitCalc() {
  const [v, setV] = useState<Record<Key, number>>(
    Object.fromEntries(FIELDS.map((f) => [f.k, f.def])) as Record<Key, number>
  );
  const [ret, setRet] = useState(20);

  const delivered = v.price - v.product - v.pack - v.ship - v.ad;
  const returned = -(v.pack + v.ship + v.back + v.ad);
  const r = ret / 100;
  const perShipped = (1 - r) * delivered + r * returned;
  const breakEven = delivered > 0 ? (delivered / (delivered - returned)) * 100 : 0;

  return (
    <div className="calc">
      <div className="calc__inputs">
        {FIELDS.map((f) => (
          <label key={f.k} className="calc__field">
            <span>{f.label}</span>
            <span className="calc__rs">
              <i aria-hidden="true">Rs</i>
              <input
                type="number"
                inputMode="numeric"
                min={0}
                step={10}
                value={Number.isFinite(v[f.k]) ? v[f.k] : ''}
                onChange={(e) => setV({ ...v, [f.k]: Math.max(0, Number(e.target.value) || 0) })}
              />
            </span>
          </label>
        ))}
        <label className="calc__field calc__field--wide">
          <span>Return rate: <b>{ret}%</b> of shipped parcels</span>
          <input className="rent__range" type="range" min={0} max={60} step={1} value={ret} onChange={(e) => setRet(Number(e.target.value))} />
        </label>
      </div>

      <div className="calc__out" aria-live="polite">
        <div className="calc__row"><span>Delivered order</span><b>{rs(delivered)}</b></div>
        <div className="calc__row"><span>Returned order</span><b>{rs(returned)}</b></div>
        <div className="calc__row calc__row--main">
          <span>Real profit per shipped order</span>
          <b className={perShipped < 0 ? 'is-loss' : ''}>{rs(perShipped)}</b>
        </div>
        <p className="calc__fine">
          {delivered <= 0
            ? 'A delivered order already loses money at these numbers: raise the price or cut cost before anything else.'
            : `You break even at a ${breakEven.toFixed(0)}% return rate. Above that, every shipped order loses money.`}
        </p>
      </div>
    </div>
  );
}
