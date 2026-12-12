import React from 'react';
import { Calendar, Settings as SettingsIcon, RotateCcw, Clock, GridLines } from 'lucide-react';
import { Difficulty } from '../utils/sudoku';

interface HeaderProps {
  dateStr: string;
  dayName: string;
  difficulty: Difficulty;
  timerSeconds: number;
  onOpenSettings: () => void;
  onOpenDatePicker: () => void;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  dateStr,
  dayName,
  difficulty,
  timerSeconds,
  onOpenSettings,
  onOpenDatePicker,
  onReset,
}) => {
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

  const getDifficultyBadge = (diff: Difficulty) => {
    switch (diff) {
      case 'Fácil':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'Médio':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'Difícil':
        return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
      default:
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <header className="w-full max-w-xl mx-auto px-4 pt-4 pb-2">
      {/* Top Bar */}
      <div className="flex items-center justify-between my-2 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-600/30 text-indigo-400 rounded-xl border border-indigo-500/20">
            <GridLines className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              Sudoku Diário
            </h1>
            <p className="text-xs text-slate-400">
              {dayName}, {formatDatePT(dateStr)}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={onOpenDatePicker}
            title="Escolher Data"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700/50"
          >
            <Calendar className="w-5 h-5" />
          </button>
          <button
            onClick={onReset}
            title="Reiniciar partida"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700/50"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          <button
            onClick={onOpenSettings}
            title="Configurações"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors border border-slate-700/50"
          >
            <SettingsIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Info Bar */}
      <div className="flex items-center justify-between bg-slate-800/80 rounded-2xl p-2.5 border border-slate-700/60 shadow-lg backdrop-blur">
        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-lg text-xs font-semibold border ${getDifficultyBadge(
              difficulty
            )}`}
          >
            Dificuldade: {difficulty}
          </span>
          <span className="text-xs text-slate-400 hidden sm:inline">
            {difficulty === 'Fácil'
              ? 'Seg/Sex (Iniciante)'
              : difficulty === 'Médio'
              ? 'Ter/Qua/Qui (Moderado)'
              : 'Sáb/Dom (Desafio)'}
          </span>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-900/60 rounded-lg text-slate-200 text-xs font-mono font-medium border border-slate-700/40">
          <Clock className="w-3.5 h-3.5 text-indigo-400" />
          <span>{formatTime(timerSeconds)}</span>
        </div>
      </div>
    </header>
  );
};
