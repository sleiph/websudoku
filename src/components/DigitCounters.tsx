import React from 'react';
import { DigitStatus } from '../types/game';
import { Check } from 'lucide-react';

interface DigitCountersProps {
  statuses: DigitStatus[];
  selectedDigit: number | null;
  onSelectDigit?: (digit: number) => void;
}

export const DigitCounters: React.FC<DigitCountersProps> = ({
  statuses,
  selectedDigit,
  onSelectDigit,
}) => {
  return (
    <div className="w-full max-w-xl mx-auto px-4 my-2">
      <div className="grid grid-cols-9 gap-1 sm:gap-1.5">
        {statuses.map(({ digit, count, isComplete, isCorrectComplete }) => {
          const isFinished = isComplete || isCorrectComplete;
          const isSelected = selectedDigit === digit;

          return (
            <button
              key={digit}
              onClick={() => onSelectDigit && onSelectDigit(digit)}
              className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl text-center border transition-all ${
                isFinished
                  ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
                  : isSelected
                  ? 'bg-indigo-600/30 border-indigo-400 text-white shadow-md shadow-indigo-500/20'
                  : 'bg-slate-800/70 border-slate-700/60 text-slate-300 hover:bg-slate-700/60'
              }`}
            >
              <div className="flex items-center gap-0.5 font-bold text-sm sm:text-base leading-none">
                <span>{digit}</span>
                {isFinished && <Check className="w-3 h-3 text-emerald-400 stroke-[3]" />}
              </div>
              <span
                className={`text-[10px] font-mono mt-0.5 leading-none ${
                  isFinished ? 'text-emerald-400 font-semibold' : 'text-slate-400'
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
