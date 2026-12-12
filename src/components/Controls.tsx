import React from 'react';
import { Undo2, Eraser, Edit3, Wand2, Check } from 'lucide-react';
import { DigitStatus } from '../types/game';

interface ControlsProps {
  isNotesMode: boolean;
  canUndo: boolean;
  onToggleNotes: () => void;
  onUndo: () => void;
  onClear: () => void;
  onSetNumber: (digit: number) => void;
  onAutoCandidates: () => void;
  digitStatuses: DigitStatus[];
  selectedDigit?: number | null;
}

export const Controls: React.FC<ControlsProps> = ({
  isNotesMode,
  canUndo,
  onToggleNotes,
  onUndo,
  onClear,
  onSetNumber,
  onAutoCandidates,
  digitStatuses,
  selectedDigit,
}) => {
  return (
    <div className="w-full max-w-xl mx-auto px-4 my-4 flex flex-col gap-3">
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
          <span className="mt-1 text-[9px] font-mono text-slate-400">Ctrl+Z / U</span>
        </button>

        <button
          onClick={onClear}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-medium text-xs transition-colors"
        >
          <Eraser className="w-5 h-5 mb-1 text-rose-400" />
          <span>Apagar</span>
          <span className="mt-1 text-[9px] font-mono text-slate-400">Del / ⌫</span>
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
          <span className={`mt-1 text-[9px] font-mono ${isNotesMode ? 'text-indigo-100/80' : 'text-slate-400'}`}>
            Shift
          </span>
        </button>

        <button
          onClick={onAutoCandidates}
          title="Preencher todas as anotações válidas"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-medium text-xs transition-colors"
        >
          <Wand2 className="w-5 h-5 mb-1 text-amber-400" />
          <span>Anotar Tudo</span>
          <span className="mt-1 text-[9px] font-mono text-slate-400">A</span>
        </button>
      </div>

      {/* Number Keypad 1-9 with digit statuses */}
      <div className="grid grid-cols-9 gap-1 sm:gap-1.5">
        {digitStatuses.map(({ digit, count, isComplete, isCorrectComplete }) => {
          const isFinished = isComplete || isCorrectComplete;
          const isSelected = selectedDigit === digit;

          return (
            <button
              key={digit}
              onClick={() => onSetNumber(digit)}
              title={`Preencher com ${digit} (atalho: ${digit})`}
              aria-label={`Preencher com ${digit} (atalho: ${digit})`}
              className={`flex flex-col items-center justify-center h-13 sm:h-15 rounded-xl border transition-all active:scale-95 shadow-md ${
                isFinished
                  ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300 hover:bg-emerald-900/50'
                  : isSelected
                  ? 'bg-indigo-600 border-indigo-400 text-white ring-2 ring-indigo-400/50 shadow-indigo-600/30'
                  : 'bg-slate-800 hover:bg-slate-700 border-slate-700/80 text-white'
              }`}
            >
              <div className="flex items-center gap-0.5 font-bold text-lg sm:text-2xl leading-none">
                <span>{digit}</span>
                {isFinished && <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400 stroke-[3]" />}
              </div>
              <span
                className={`text-[9px] sm:text-[10px] font-mono font-medium leading-none mt-0.5 ${
                  isFinished ? 'text-emerald-400 font-semibold' : isSelected ? 'text-indigo-200' : 'text-slate-400'
                }`}
              >
                {count}/9
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
