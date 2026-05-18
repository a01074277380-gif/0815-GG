import React, { useState } from 'react';
import { Search, Edit2 } from 'lucide-react';
import { mockDatabase } from '../data/mockDatabase';

export default function CurrentMouseBox({ currentMouse, setCurrentMouse }) {
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleSelect = (mouse) => {
    setCurrentMouse(mouse);
    setIsEditing(false);
    setSearchTerm('');
  };

  const filteredMice = mockDatabase.filter(m => 
    m.model_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-card p-5 rounded-xl border border-blue-500/30 shadow-lg relative shrink-0">
      <h2 className="text-xs text-blue-400 font-semibold uppercase tracking-wider mb-2">내 기준 마우스 (현재 쉘)</h2>
      
      {!isEditing ? (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white truncate pr-2">{currentMouse.model_name}</h3>
            <button 
              onClick={() => setIsEditing(true)}
              className="text-slate-400 hover:text-brand transition-colors shrink-0"
            >
              <Edit2 size={16} />
            </button>
          </div>
          <div className="flex gap-3 text-xs text-slate-400">
            <span>{currentMouse.brand}</span>
            <span>&bull;</span>
            <span>{currentMouse.weight}g</span>
          </div>
        </div>
      ) : (
        <div className="relative mt-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="마우스 모델명 검색..."
              value={searchTerm}
              onChange={handleSearch}
              autoFocus
              className="w-full bg-slate-900 border border-brand/50 rounded-lg py-2 pl-9 pr-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand"
            />
          </div>
          {searchTerm && (
            <div className="absolute top-full left-0 w-full mt-2 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-20 max-h-48 overflow-y-auto">
              {filteredMice.length > 0 ? (
                filteredMice.map(mouse => (
                  <button
                    key={mouse.id}
                    onClick={() => handleSelect(mouse)}
                    className="w-full text-left px-3 py-2 text-sm hover:bg-slate-700 text-slate-200 transition-colors border-b border-slate-700/50 last:border-0"
                  >
                    {mouse.model_name} <span className="text-[10px] text-slate-500 ml-1">{mouse.brand}</span>
                  </button>
                ))
              ) : (
                <div className="px-3 py-2 text-slate-400 text-sm">결과 없음</div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
