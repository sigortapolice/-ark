import React from 'react';
import { Trophy, Award, X } from 'lucide-react';
import { DrawResult } from '../types';

interface WinnerModalProps {
  result: DrawResult | null;
  onClose: () => void;
  isOpen: boolean;
  isAiLoading: boolean;
}

const WinnerModal: React.FC<WinnerModalProps> = ({ result, onClose, isOpen }) => {
  if (!isOpen || !result) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Content */}
      <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-600 w-full max-w-sm rounded-2xl p-6 shadow-2xl animate-[fadeIn_0.5s_ease-out]">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <div className="text-center space-y-6">
          
          {/* Main Winner */}
          <div className="space-y-4 pt-4">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-b from-yellow-300 to-yellow-600 shadow-lg shadow-yellow-500/30 animate-[bounce_1s_infinite]">
              <Trophy size={48} className="text-white" />
            </div>
            <div>
              <h3 className="text-yellow-400 font-bold uppercase tracking-widest text-sm mb-2">Asıl Talihli</h3>
              <div className="text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 drop-shadow-sm leading-none">
                {result.mainWinner}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-slate-700 w-full" />

          {/* Reserve Winner */}
          <div className="flex items-center justify-center gap-4 bg-slate-800/80 p-4 rounded-xl border border-slate-700/50">
            <div className="p-2 bg-slate-700 rounded-full">
              <Award size={20} className="text-slate-300" />
            </div>
            <div className="text-left">
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Yedek Talihli</div>
              <div className="text-3xl font-bold text-slate-200">{result.reserveWinner}</div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-900/50 transform hover:scale-[1.02] text-lg"
          >
            Yeni Çekiliş Yap
          </button>
        </div>
      </div>
    </div>
  );
};

export default WinnerModal;