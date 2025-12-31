import React, { useMemo, useState, useEffect } from 'react';
import { clsx } from 'clsx';
import { Trash2, CheckCircle2, X } from 'lucide-react';

interface NumberGridProps {
  totalNumbers: number;
  initialExcluded: Set<number>;
  onSave: (excluded: Set<number>) => void;
  isOpen: boolean;
  onClose: () => void;
}

const NumberGrid: React.FC<NumberGridProps> = ({ 
  totalNumbers, 
  initialExcluded, 
  onSave, 
  isOpen, 
  onClose,
}) => {
  const numbers = useMemo(() => Array.from({ length: totalNumbers }, (_, i) => i + 1), [totalNumbers]);
  const [localExcluded, setLocalExcluded] = useState<Set<number>>(new Set());

  // Sync state when modal opens
  useEffect(() => {
    if (isOpen) {
      setLocalExcluded(new Set(initialExcluded));
    }
  }, [isOpen, initialExcluded]);

  const toggleLocalExclusion = (num: number) => {
    setLocalExcluded(prev => {
      const next = new Set(prev);
      if (next.has(num)) {
        next.delete(num);
      } else {
        next.add(num);
      }
      return next;
    });
  };

  const handleClearAll = () => {
    setLocalExcluded(new Set());
  };

  const handleSave = () => {
    onSave(localExcluded);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-2 sm:p-6">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-5xl h-[90vh] flex flex-col shadow-2xl animate-[fadeIn_0.2s_ease-out]">
        <div className="p-4 sm:p-6 border-b border-slate-700 flex justify-between items-center bg-slate-800/50 rounded-t-2xl">
          <h3 className="text-xl font-bold text-white flex items-center gap-3">
            <Trash2 className="w-6 h-6 text-red-400" />
            Çıkarılacak Numaralar
          </h3>
          <div className="flex gap-4 items-center">
             <button 
              onClick={handleClearAll}
              className="text-sm text-red-400 hover:text-red-300 underline font-medium"
            >
              Tümünü Temizle
            </button>
            <button onClick={onClose} className="text-slate-400 hover:text-white p-2 hover:bg-slate-700/50 rounded-full transition-colors">
              <X size={24} />
            </button>
          </div>
        </div>
        
        <div className="p-4 sm:p-6 overflow-y-auto grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-3 sm:gap-4 flex-1 custom-scrollbar content-start">
          {numbers.map((num) => {
            const isExcluded = localExcluded.has(num);
            return (
              <button
                key={num}
                onClick={() => toggleLocalExclusion(num)}
                className={clsx(
                  "aspect-square rounded-xl text-lg font-bold flex items-center justify-center transition-all duration-200 relative overflow-hidden shadow-md",
                  isExcluded 
                    ? "bg-red-500/20 text-red-500 border-2 border-red-500/50" 
                    : "bg-slate-800 text-slate-300 border border-slate-700 hover:bg-emerald-500/20 hover:text-emerald-400 hover:border-emerald-500/50 hover:scale-105"
                )}
              >
                {num}
                {isExcluded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-[1px]">
                    <Trash2 size={24} className="text-red-500 animate-[bounce_0.2s_ease-in-out]" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="p-4 sm:p-6 border-t border-slate-700 bg-slate-800/50 rounded-b-2xl grid grid-cols-2 gap-4">
           <button 
            onClick={onClose}
             className="w-full py-4 bg-slate-700 hover:bg-slate-600 text-slate-200 font-bold rounded-xl transition-colors text-lg"
          >
            Vazgeç
          </button>
           <button 
            onClick={handleSave}
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/20 text-lg"
          >
            <CheckCircle2 size={24} />
            Kaydet ({localExcluded.size})
          </button>
        </div>
      </div>
    </div>
  );
};

export default NumberGrid;