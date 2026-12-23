"use client";

import { useState } from "react";

export default function ModelExample() {
  const [growth, setGrowth] = useState(10);
  const years = [1, 2, 3];
  return (
    <div className="mb-5 border border-line bg-stage-raised p-5 text-bone">
      <p className="type-label text-xs text-maroon">Interactive example · Revenue forecast</p>
      <p className="my-3 text-sm">Start with $10M in sample revenue. Change annual growth to update all three years.</p>
      <label className="block text-sm">Annual growth <strong>{growth}%</strong>
        <input className="my-3 block w-full accent-current" type="range" min="-10" max="30" value={growth} onChange={e => setGrowth(Number(e.target.value))} />
      </label>
      <output className="grid grid-cols-3 gap-2">
        {years.map(year => (
          <span key={year} className="border-t border-line pt-2 text-xs">Year {year}
            <strong className="mt-1 block text-base tabular-nums">${(10 * (1 + growth / 100) ** year).toFixed(2)}M</strong>
          </span>
        ))}
      </output>
    </div>
  );
}
