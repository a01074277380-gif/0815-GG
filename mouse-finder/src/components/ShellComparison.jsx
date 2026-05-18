import React from 'react';
import { X } from 'lucide-react';

const SvgOverlay = ({ currentPath, comparePath, title, heightClass = "h-48" }) => (
  <div className={`relative w-full ${heightClass} bg-slate-900 border border-slate-700 rounded-xl overflow-hidden flex flex-col items-center justify-center p-4`}>
    <h3 className="absolute top-4 left-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</h3>
    <svg viewBox="0 0 100 100" className="w-full h-full max-w-sm" preserveAspectRatio="xMidYMid meet">
      {/* Current Mouse Outline */}
      <path 
        d={currentPath} 
        stroke="#3B82F6" 
        fill="none" 
        strokeWidth="2" 
        className="transition-all duration-500"
      />
      {/* Searched Mouse Outline (if exists) */}
      {comparePath && (
        <path 
          d={comparePath} 
          stroke="#EAB308" 
          fill="none" 
          strokeWidth="2" 
          className="transition-all duration-500"
        />
      )}
    </svg>
  </div>
);

export default function ShellComparison({ currentMouse, compareMouse, onClose }) {
  const currentShell = currentMouse?.shell;
  const compareShell = compareMouse?.shell;

  if (!currentShell) return <div className="h-full flex items-center justify-center text-slate-500 bg-card">마우스 데이터가 없습니다.</div>;

  return (
    <div className="flex flex-col h-full bg-card p-6 border-l border-slate-700 overflow-y-auto">
      <div className="flex justify-between items-center mb-6 shrink-0">
        <h2 className="text-xl font-bold text-white">쉘 윤곽선 비교 뷰</h2>
        <div className="flex gap-4 text-sm items-center">
          <div className="flex items-center gap-2">
            <div className="w-4 h-1 bg-blue-500 rounded-full"></div>
            <span className="text-slate-300">현재 쉘</span>
          </div>
          <div className="flex items-center gap-2 mr-2">
            <div className="w-4 h-1 bg-yellow-500 rounded-full"></div>
            <span className="text-slate-300">검색된 쉘</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors border border-slate-700"
            title="닫기"
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-4 min-h-[500px]">
        {/* Top 1/2: Side profile */}
        <div className="flex-1 min-h-0 flex flex-col">
          <SvgOverlay 
            title="Side Profile (측면 뷰)"
            heightClass="flex-1"
            currentPath={currentShell.side_path} 
            comparePath={compareShell?.side_path} 
          />
        </div>
        
        {/* Bottom 1/2: Top View */}
        <div className="flex-1 min-h-0 flex flex-col">
          <SvgOverlay 
            title="Top View (상단 뷰)"
            heightClass="flex-1"
            currentPath={currentShell.top_path} 
            comparePath={compareShell?.top_path} 
          />
        </div>
      </div>
      
      {/* Spec Table */}
      {compareMouse && (
        <div className="mt-6 shrink-0 p-4 bg-slate-900 border border-slate-700 rounded-xl overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr>
                <th className="py-2 text-slate-400 font-medium">제원 비교</th>
                <th className="py-2 text-blue-400">{currentMouse.model_name}</th>
                <th className="py-2 text-yellow-400">{compareMouse.model_name}</th>
                <th className="py-2 text-right text-slate-400 font-medium">차이</th>
              </tr>
            </thead>
            <tbody>
              {['length_mm', 'width_mm', 'height_mm'].map(dim => {
                const curVal = currentShell[dim];
                const cmpVal = compareShell[dim];
                const diff = (cmpVal - curVal).toFixed(1);
                const label = dim === 'length_mm' ? '길이 (mm)' : dim === 'width_mm' ? '너비 (mm)' : '높이 (mm)';
                return (
                  <tr key={dim} className="border-t border-slate-800">
                    <td className="py-2 text-slate-300">{label}</td>
                    <td className="py-2 text-slate-300">{curVal.toFixed(1)}</td>
                    <td className="py-2 text-slate-300">{cmpVal.toFixed(1)}</td>
                    <td className="py-2 text-right">
                      {diff == 0 ? <span className="text-slate-500">동일</span> : diff > 0 ? <span className="text-red-400">+{diff}</span> : <span className="text-blue-400">{diff}</span>}
                    </td>
                  </tr>
                )
              })}
              <tr className="border-t border-slate-800">
                <td className="py-2 text-slate-300">무게 (g)</td>
                <td className="py-2 text-slate-300">{currentMouse.weight}</td>
                <td className="py-2 text-slate-300">{compareMouse.weight}</td>
                <td className="py-2 text-right">
                  {compareMouse.weight - currentMouse.weight == 0 ? <span className="text-slate-500">동일</span> : compareMouse.weight - currentMouse.weight > 0 ? <span className="text-red-400">+{compareMouse.weight - currentMouse.weight}</span> : <span className="text-blue-400">{compareMouse.weight - currentMouse.weight}</span>}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
