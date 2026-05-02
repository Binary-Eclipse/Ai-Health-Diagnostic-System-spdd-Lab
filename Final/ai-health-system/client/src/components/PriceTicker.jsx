import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const PriceTicker = () => {
  const [prices, setPrices] = useState([
    { name: 'Paracetamol', price: '৳15', change: '+2%' },
    { name: 'Azithromycin', price: '৳35', change: '-1%' },
    { name: 'Napa Extend', price: '৳12', change: '0%' }
  ]);

  return (
    <div className="hidden lg:flex items-center gap-6 overflow-hidden bg-slate-100 px-4 py-2 rounded-full border border-slate-200">
      <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap uppercase tracking-widest">Medicine Prices (Dhaka)</span>
      <div className="flex gap-4 items-center animate-marquee">
        {prices.map((p, i) => (
          <div key={i} className="flex items-center gap-2 whitespace-nowrap">
            <span className="text-xs font-semibold text-slate-700">{p.name}</span>
            <span className="text-xs font-mono text-slate-900">{p.price}</span>
            <span className={`text-[10px] flex items-center ${p.change.startsWith('+') ? 'text-red-500' : 'text-emerald-500'}`}>
              {p.change.startsWith('+') ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
              {p.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PriceTicker;
