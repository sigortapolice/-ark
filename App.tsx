import React, { useState, useMemo } from 'react';
import Wheel from './components/Wheel';
import NumberGrid from './components/NumberGrid';
import WinnerModal from './components/WinnerModal';
import { WheelSegment, DrawResult } from './types';
import { Settings2, RotateCw, AlertTriangle } from 'lucide-react';

const TOTAL_NUMBERS = 140;

// Color palette for the wheel
const COLORS = [
  '#3b82f6', // blue-500
  '#ef4444', // red-500
  '#10b981', // emerald-500
  '#f59e0b', // amber-500
  '#8b5cf6', // violet-500
  '#ec4899', // pink-500
  '#06b6d4', // cyan-500
  '#84cc16', // lime-500
];

function App() {
  const [excludedNumbers, setExcludedNumbers] = useState<Set<number>>(new Set());
  const [isGridOpen, setIsGridOpen] = useState(false);
  const [mustSpin, setMustSpin] = useState(false);
  const [winningIndex, setWinningIndex] = useState(0); // Index in the segments array
  const [drawResult, setDrawResult] = useState<DrawResult | null>(null);
  const [showModal, setShowModal] = useState(false);

  // Derive available segments based on exclusions
  const segments: WheelSegment[] = useMemo(() => {
    const activeNumbers: WheelSegment[] = [];
    let colorIndex = 0;
    
    for (let i = 1; i <= TOTAL_NUMBERS; i++) {
      if (!excludedNumbers.has(i)) {
        activeNumbers.push({
          id: i,
          label: i.toString(),
          color: COLORS[colorIndex % COLORS.length]
        });
        colorIndex++;
      }
    }
    return activeNumbers;
  }, [excludedNumbers]);

  const handleSaveExclusions = (newExcluded: Set<number>) => {
    setExcludedNumbers(newExcluded);
    setIsGridOpen(false);
  };

  const handleSpinClick = () => {
    if (mustSpin) return;
    if (segments.length < 2) {
      alert("Çekiliş için en az 2 numara gereklidir!");
      return;
    }

    // Logic to determine winner BEFORE spin
    const randomIndex = Math.floor(Math.random() * segments.length);
    const mainWinner = segments[randomIndex].id;

    // Determine Reserve Winner (logic: pick random from remaining)
    const remainingSegments = segments.filter(s => s.id !== mainWinner);
    if (remainingSegments.length === 0) {
       alert("Yedek talihli için yeterli numara yok!");
       return;
    }
    const reserveRandomIndex = Math.floor(Math.random() * remainingSegments.length);
    const reserveWinner = remainingSegments[reserveRandomIndex].id;

    setWinningIndex(randomIndex);
    setDrawResult({ mainWinner, reserveWinner });
    setMustSpin(true);
  };

  const handleSpinFinished = () => {
    setMustSpin(false);
    setShowModal(true);
  };

  return (
    <div className="h-[100dvh] bg-[#0f172a] text-slate-100 flex flex-col overflow-hidden relative">
      
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900 to-[#1e293b] -z-20"></div>

      {/* Increased max-w to xl (approx 576px) and reduced padding to px-2 */}
      <main className="flex-1 flex flex-col items-center justify-center w-full max-w-xl mx-auto px-2 h-full py-2 gap-3">
        
        {/* Info Card - Very Compact */}
        <div className="w-full bg-slate-800/60 backdrop-blur-sm rounded-2xl p-2 border border-slate-700/50 flex items-center justify-between shadow-lg shrink-0">
          <div className="text-center flex-1 border-r border-slate-700/50">
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Aday</div>
            <div className="text-lg font-black text-emerald-400 leading-none">{segments.length}</div>
          </div>
          <div className="text-center flex-1">
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Kura Dışı</div>
            <div className="text-lg font-black text-red-400 leading-none">{excludedNumbers.size}</div>
          </div>
        </div>

        {/* The Wheel - Fit to remaining space, allowed to grow larger */}
        <div className="relative flex-1 w-full flex items-center justify-center min-h-0">
          <div className="w-full max-w-[600px] aspect-square relative">
             <Wheel 
              segments={segments} 
              mustSpin={mustSpin}
              prizeNumber={winningIndex}
              onFinished={handleSpinFinished}
            />
          </div>
        </div>

        {/* Controls - Compact & Bottom */}
        <div className="w-full space-y-2 shrink-0 pb-2">
          <button
            onClick={handleSpinClick}
            disabled={mustSpin || segments.length < 2}
            className={`
              w-full py-3 rounded-2xl font-black text-lg tracking-widest uppercase shadow-2xl transform transition-all border-b-4
              flex items-center justify-center gap-2 active:border-b-0 active:translate-y-1
              ${mustSpin 
                ? 'bg-slate-700 border-slate-900 text-slate-500 cursor-not-allowed' 
                : 'bg-emerald-500 border-emerald-700 hover:bg-emerald-400 hover:border-emerald-600 text-white shadow-emerald-900/40'
              }
            `}
          >
            {mustSpin ? (
              <>Dönüyor...</>
            ) : (
              <>
                <RotateCw size={20} className={mustSpin ? "animate-spin" : ""} />
                Çarkı Çevir
              </>
            )}
          </button>

          <button 
            onClick={() => setIsGridOpen(true)}
            className="w-full py-3 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-400 hover:text-white transition-colors flex items-center justify-center gap-2 font-semibold text-sm"
          >
            <Settings2 size={16} />
            <span>Numaraları Düzenle</span>
          </button>
          
          {segments.length < 2 && (
            <div className="flex items-center gap-2 text-amber-500 text-[10px] justify-center bg-amber-900/20 p-2 rounded-lg">
              <AlertTriangle size={12} />
              <span>Yetersiz numara.</span>
            </div>
          )}
        </div>
      </main>

      {/* Modals */}
      <NumberGrid 
        totalNumbers={TOTAL_NUMBERS}
        initialExcluded={excludedNumbers}
        onSave={handleSaveExclusions}
        isOpen={isGridOpen}
        onClose={() => setIsGridOpen(false)}
      />

      <WinnerModal 
        isOpen={showModal}
        result={drawResult}
        onClose={() => setShowModal(false)}
        isAiLoading={false}
      />
    </div>
  );
}

export default App;