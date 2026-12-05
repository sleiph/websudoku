import React, { useState } from 'react';
import { X, Calendar as CalendarIcon, ArrowLeft } from 'lucide-react';
import { getTodayDateStr } from '../hooks/useSudokuGame';

interface DatePickerModalProps {
  isOpen: boolean;
  currentDateStr: string;
  onClose: () => void;
  onSelectDate: (dateStr: string) => void;
}

export const DatePickerModal: React.FC<DatePickerModalProps> = ({
  isOpen,
  currentDateStr,
  onClose,
  onSelectDate,
}) => {
  const [selected, setSelected] = useState(currentDateStr);
  if (!isOpen) return null;

  const today = getTodayDateStr();

  const handleApply = () => {
    if (selected) {
      onSelectDate(selected);
      onClose();
    }
  };

  const handleSelectToday = () => {
    setSelected(today);
    onSelectDate(today);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-sm bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/50">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-indigo-400" />
            Escolher Partida
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <p className="text-xs text-slate-400">
            Cada dia possui um desafio único com dificuldade pré-determinada pelo dia da semana.
          </p>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Selecione a Data:
            </label>
            <input
              type="date"
              value={selected}
              max={today}
              onChange={(e) => setSelected(e.target.value)}
              className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <button
              onClick={handleSelectToday}
              className="w-1/2 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 font-semibold text-xs border border-slate-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Ir para Hoje
            </button>
            <button
              onClick={handleApply}
              className="w-1/2 py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-colors"
            >
              Carregar Partida
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
