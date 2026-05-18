import { useState } from 'react';
import { mockDatabase } from './data/mockDatabase';
import CurrentMouseBox from './components/CurrentMouseBox';
import FilterSidebar from './components/FilterSidebar';
import ShellComparison from './components/ShellComparison';

function App() {
  const [currentMouse, setCurrentMouse] = useState(mockDatabase[0]);
  const [filters, setFilters] = useState({
    grip: [],
    brand: '',
  });
  const [compareMouse, setCompareMouse] = useState(null);

  const filteredMice = mockDatabase.filter(mouse => {
    if (mouse.id === currentMouse.id) return false;
    
    // Grip filter (using grip_type from the new schema)
    if (filters.grip.length > 0) {
      const hasGrip = filters.grip.some(g => mouse.grip_type.includes(g));
      if (!hasGrip) return false;
    }
    
    // Brand filter
    if (filters.brand && mouse.brand !== filters.brand) return false;
    
    return true;
  });

  return (
    <div className="flex h-screen w-full bg-dark text-slate-50 overflow-hidden selection:bg-brand/30">
      {/* Left Panel */}
      <div className={`transition-all duration-500 ease-in-out h-full flex flex-col bg-slate-900/50 ${compareMouse ? 'w-2/5 shrink-0 border-r border-slate-800' : 'w-full'}`}>
        <header className="p-4 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center font-bold text-white text-xl">M</div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">MouseFinder AI</h1>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-6 custom-scrollbar">
          <CurrentMouseBox 
            currentMouse={currentMouse} 
            setCurrentMouse={(m) => {
              setCurrentMouse(m);
              setCompareMouse(null); // Reset comparison when current changes
            }} 
          />
          
          <FilterSidebar filters={filters} setFilters={setFilters} />
          
          <div>
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">검색된 마우스 ({filteredMice.length})</h3>
            <div className={compareMouse ? "flex flex-col gap-3" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"}>
              {filteredMice.map(mouse => {
                const isSelected = compareMouse?.id === mouse.id;
                return (
                  <div
                    key={mouse.id}
                    className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
                      isSelected 
                        ? 'bg-slate-800 border-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.15)]' 
                        : 'bg-card border-slate-700 hover:border-slate-500 hover:bg-slate-700/30'
                    }`}
                  >
                    <div className="flex items-center flex-1 min-w-0 mr-2">
                      <div className="w-14 h-10 bg-slate-900 rounded shrink-0 overflow-hidden mr-3 border border-slate-800 hidden sm:block">
                        <img src={mouse.thumbnail_url} alt={mouse.model_name} className="w-full h-full object-cover opacity-80" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs text-brand mb-0.5">{mouse.brand}</div>
                        <div className="text-sm font-bold text-white truncate">{mouse.model_name}</div>
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button 
                        onClick={() => setCompareMouse(mouse)}
                        className={`text-xs px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap font-medium border ${
                          isSelected ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50' : 'bg-slate-700 hover:bg-slate-600 text-white border-transparent'
                        }`}
                      >
                        쉘 비교
                      </button>
                      <a 
                        href={mouse.link}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-brand hover:bg-blue-600 text-white p-1.5 rounded-lg transition-colors flex items-center justify-center"
                        title="구매 링크"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                      </a>
                    </div>
                  </div>
                );
              })}
              {filteredMice.length === 0 && (
                <div className="text-center p-6 text-slate-500 text-sm bg-card rounded-xl border border-slate-800">
                  조건에 맞는 마우스가 없습니다.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel (60%) */}
      {compareMouse && (
        <div className="w-3/5 h-full relative bg-card shadow-[-10px_0_30px_rgba(0,0,0,0.5)] z-10">
          <ShellComparison currentMouse={currentMouse} compareMouse={compareMouse} onClose={() => setCompareMouse(null)} />
        </div>
      )}
    </div>
  );
}

export default App;
