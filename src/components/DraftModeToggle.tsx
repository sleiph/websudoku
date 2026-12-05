import React from 'react';
import { Edit3, Hash } from 'lucide-react';

interface DraftModeToggleProps {
  isNotesMode: boolean;
  onToggle: () => void;
}

export const DraftModeToggle: React.FC<DraftModeToggleProps> = ({
  isNotesMode,
  onToggle,
}) => {
  return (
    <div className="w-full max-w-xl mx-auto px-4 my-2">
      <button
        onClick={onToggle}
        className={`w-full py-3 px-4 rounded-2xl border transition-all duration-200 flex items-center justify-between shadow-lg select-none ${
          isNotesMode
            ? 'bg-gradient-to-r from-indigo-900/90 via-indigo-800/90 to-purple-900/90 border-indigo-400 text-white ring-2 ring-indigo-500/50 shadow-indigo-900/40'
            : 'bg-slate-800/90 hover:bg-slate-700/90 border-slate-700 text-slate-300'
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`p-2 rounded-xl transition-colors ${
              isNotesMode ? 'bg-indigo-500 text-white shadow-md' : 'bg-slate-700 text-slate-400'
            }`}
          >
            {isNotesMode ? <Edit3 className="w-5 h-5 animate-pulse" /> : <Hash className="w-5 h-5" />}
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm sm:text-base tracking-tight text-white">
                {isNotesMode ? 'Modo Rascunho (Anotações)' : 'Modo Preenchimento'}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-semibold bg-slate-900/60 border border-slate-700/60 text-indigo-300">
                Atalho: Shift
              </span>
            </div>
            <p className="text-xs text-slate-300/80">
              {isNotesMode
                ? 'Inserindo pequenos números de rascunho nas células'
                : 'Inserindo números definitivos na grade'}
            </p>
          </div>
        </div>

        {/* Switch Toggle graphic */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold font-mono">
            {isNotesMode ? 'LIGADO' : 'DESLIGADO'}
          </span>
          <div
            className={`w-12 h-6 rounded-full p-0.5 border transition-colors duration-200 ease-in-out ${
              isNotesMode ? 'bg-indigo-600 border-indigo-400' : 'bg-slate-700 border-slate-600'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-200 ease-in-out flex items-center justify-center ${
                isNotesMode ? 'translate-x-6' : 'translate-x-0'
              }`}
            >
              {isNotesMode && <div className="w-1.5 h-1.5 rounded-full bg-indigo-600" />}
            </div>
          </div>
        </div>
      </button>
    </div>
  );
};
