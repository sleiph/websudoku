import React from 'react';
import { Undo2, Eraser, Edit3, Wand2 } from 'lucide-react';

interface ControlsProps {
  isNotesMode: boolean;
  canUndo: boolean;
  onToggleNotes: () => void;
  onUndo: () => void;
  onClear: () => void;
  onSetNumber: (digit: number) => void;
  onAutoCandidates: () => void;
}

export const Controls: React.FC<ControlsProps> = ({
  isNotesMode,
  canUndo,
  onToggleNotes,
  onUndo,
  onClear,
  onSetNumber,
  onAutoCandidates,
}) => {
  return (
    <div className="w-full max-w-xl mx-auto px-4 my-2 flex flex-col gap-3">
      {/* Utility Action Buttons */}
      <div className="grid grid-cols-4 gap-2">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl font-medium text-xs border transition-colors ${
            canUndo
              ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-200'
              : 'bg-slate-900/50 border-slate-800 text-slate-600 cursor-not-allowed'
          }`}
        >
          <Undo2 className="w-5 h-5 mb-1" />
          <span>Desfazer</span>
        </button>

        <button
          onClick={onClear}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-medium text-xs transition-colors"
        >
          <Eraser className="w-5 h-5 mb-1 text-rose-400" />
          <span>Apagar</span>
        </button>

        <button
          onClick={onToggleNotes}
          className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl font-medium text-xs border transition-all ${
            isNotesMode
              ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-600/30'
              : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
          }`}
        >
          <Edit3 className="w-5 h-5 mb-1" />
          <span className="flex items-center gap-1">
            Rascunho
            <span
              className={`text-[9px] px-1 py-0.2 rounded ${
                isNotesMode ? 'bg-indigo-900 text-indigo-100 font-bold' : 'bg-slate-700 text-slate-400'
              }`}
            >
              {isNotesMode ? 'ON' : 'OFF'}
            </span>
          </span>
        </button>

        <button
          onClick={onAutoCandidates}
          title="Preencher todas as anotações válidas"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-medium text-xs transition-colors"
        >
          <Wand2 className="w-5 h-5 mb-1 text-amber-400" />
          <span>Anotar Tudo</span>
        </button>
      </div>

      {/* Number Keypad 1-9 */}
      <div className="grid grid-cols-9 gap-1 sm:gap-1.5">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
          <button
            key={digit}
            onClick={() => onSetNumber(digit)}
            className="flex items-center justify-center h-12 sm:h-14 rounded-xl bg-slate-800 hover:bg-slate-700 active:bg-indigo-600 border border-slate-700/80 text-white font-bold text-xl sm:text-2xl shadow-md transition-all active:scale-95"
          >
            {digit}
          </button>
        ))}
      </div>
    </div>
  );
};
