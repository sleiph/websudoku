import React from 'react';
import { Trophy, Clock, Calendar, CheckCircle2 } from 'lucide-react';
import { Difficulty } from '../utils/sudoku';

interface VictoryModalProps {
  isOpen: boolean;
  timerSeconds: number;
  dateStr: string;
  difficulty: Difficulty;
  onClose: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  isOpen,
  timerSeconds,
  dateStr,
  difficulty,
  onClose,
}) => {
  if (!isOpen) return null;

  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const formatDatePT = (dStr: string) => {
    const [y, m, d] = dStr.split('-').map(Number);
    const date = new Date(y, m - 1, d);
    return date.toLocaleDateString('pt-BR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-sm bg-slate-900 border border-emerald-500/30 rounded-3xl shadow-2xl overflow-hidden text-center p-6 space-y-5">
        <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <Trophy className="w-8 h-8 animate-bounce" />
        </div>

        <div>
          <h2 className="text-2xl font-black text-white tracking-tight">
            Parabéns! 🎉
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            Você completou o Sudoku do dia!
          </p>
        </div>

        <div className="bg-slate-800/60 rounded-2xl p-4 border border-slate-700/60 space-y-3 text-left">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-slate-400" /> Data:
            </span>
            <span className="font-semibold text-slate-200">
              {formatDatePT(dateStr)}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Dificuldade:
            </span>
            <span className="font-semibold text-emerald-400">
              {difficulty}
            </span>
          </div>

          <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-700/50">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-indigo-400" /> Tempo Final:
            </span>
            <span className="font-mono font-bold text-indigo-300 text-sm">
              {formatTime(timerSeconds)}
            </span>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors shadow-lg shadow-emerald-600/30"
        >
          Ver Tabuleiro Concluído
        </button>
      </div>
    </div>
  );
};
