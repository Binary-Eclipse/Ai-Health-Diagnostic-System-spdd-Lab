import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

// Medicine price data sourced from local_pharmacy_data.csv (Bangladesh market, 2026)
// In production, this should be fetched from GET /api/pharmacy-prices endpoint
const PHARMACY_DATA = [
  { name: 'Paracetamol 500mg', price: '৳15', change: '+20%', region: 'Dhaka' },
  { name: 'Azithromycin 500mg', price: '৳35', change: '-8.6%', region: 'Dhaka' },
  { name: 'Napa Extend', price: '৳12', change: '+20%', region: 'Chittagong' },
  { name: 'ORS Saline', price: '৳15', change: '0%', region: 'Dhaka' },
  { name: 'Amoxicillin 500mg', price: '৳20', change: '+11.1%', region: 'Dhaka' },
  { name: 'Ciprofloxacin 500mg', price: '৳24', change: '+9.1%', region: 'Chittagong' },
  { name: 'Metronidazole 400mg', price: '৳7', change: '+16.7%', region: 'Rajshahi' },
  { name: 'Omeprazole 20mg', price: '৳6', change: '+9.1%', region: 'Khulna' },
  { name: 'Salbutamol Inhaler', price: '৳120', change: '+9.1%', region: 'Dhaka' },
  { name: 'Insulin Regular', price: '৳380', change: '+8.6%', region: 'Dhaka' },
  { name: 'Ceftriaxone 1g IV', price: '৳310', change: '+10.7%', region: 'Dhaka' },
  { name: 'Losartan 50mg', price: '৳13', change: '+8.3%', region: 'Dhaka' },
  { name: 'Metformin 500mg', price: '৳6.5', change: '+8.3%', region: 'Dhaka' },
  { name: 'Fexo 120mg', price: '৳9', change: '+12.5%', region: 'Sylhet' },
  { name: 'Doxycycline 100mg', price: '৳16', change: '+14.3%', region: 'Sylhet' },
];

const PriceTicker = () => {
  const [offset, setOffset] = useState(0);
  const itemWidth = 220; // px per item
  const totalWidth = PHARMACY_DATA.length * itemWidth;

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset(prev => (prev + 1) % totalWidth);
    }, 30); // smooth scroll
    return () => clearInterval(interval);
  }, [totalWidth]);

  const getTrendIcon = (change) => {
    if (change.startsWith('+')) return <TrendingUp size={10} />;
    if (change.startsWith('-')) return <TrendingDown size={10} />;
    return <Minus size={10} />;
  };

  const getTrendColor = (change) => {
    if (change.startsWith('+')) return 'text-red-500';
    if (change.startsWith('-')) return 'text-emerald-500';
    return 'text-slate-400';
  };

  return (
    <div className="hidden lg:flex items-center gap-3 overflow-hidden bg-slate-100 px-4 py-2 rounded-full border border-slate-200 max-w-md">
      <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap uppercase tracking-widest shrink-0">
        Medicine Prices (BD)
      </span>
      <div className="overflow-hidden flex-1">
        <div
          className="flex gap-6 items-center"
          style={{
            transform: `translateX(-${offset}px)`,
            width: `${totalWidth * 2}px`,
            willChange: 'transform',
          }}
        >
          {/* Duplicate list for seamless loop */}
          {[...PHARMACY_DATA, ...PHARMACY_DATA].map((item, i) => (
            <div key={i} className="flex items-center gap-2 whitespace-nowrap" style={{ minWidth: `${itemWidth}px` }}>
              <span className="text-xs font-semibold text-slate-700">{item.name}</span>
              <span className="text-xs font-mono text-slate-900">{item.price}</span>
              <span className={`text-[10px] flex items-center gap-0.5 font-bold ${getTrendColor(item.change)}`}>
                {getTrendIcon(item.change)}
                {item.change}
              </span>
              <span className="text-[9px] text-slate-400">({item.region})</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PriceTicker;
