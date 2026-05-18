import React from 'react';

export default function FilterSidebar({ filters, setFilters }) {
  const handleGripToggle = (grip) => {
    const newGrips = filters.grip.includes(grip)
      ? filters.grip.filter(g => g !== grip)
      : [...filters.grip, grip];
    setFilters({ ...filters, grip: newGrips });
  };

  const handleBrandChange = (e) => {
    setFilters({ ...filters, brand: e.target.value });
  };

  return (
    <div className="bg-card p-5 rounded-xl border border-slate-700 space-y-5 shrink-0">
      <div>
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between">
          <span>그립 필터</span>
          {filters.grip.length > 0 && <span className="text-[10px] bg-brand/20 text-brand px-1.5 py-0.5 rounded">{filters.grip.length}</span>}
        </h3>
        <div className="flex gap-2">
          {['claw', 'fingertip', 'palm'].map(grip => (
            <button
              key={grip}
              onClick={() => handleGripToggle(grip)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                filters.grip.includes(grip)
                  ? 'bg-brand text-white'
                  : 'bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {grip === 'claw' ? '클로' : grip === 'fingertip' ? '핑거팁' : '팜'}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">제조사</h3>
        <select
          value={filters.brand}
          onChange={handleBrandChange}
          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-brand transition-colors"
        >
          <option value="">모든 브랜드</option>
          <option value="Logitech">Logitech</option>
          <option value="Razer">Razer</option>
          <option value="Zowie">Zowie</option>
          <option value="Lamzu">Lamzu</option>
          <option value="Pulsar">Pulsar</option>
        </select>
      </div>
    </div>
  );
}
