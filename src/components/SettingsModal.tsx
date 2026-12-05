import React from 'react';
import { X, Check, ShieldAlert, Sparkles, Filter, Highlighter } from 'lucide-react';
import { Settings } from '../types/game';

interface SettingsModalProps {
  isOpen: boolean;
  settings: Settings;
  onClose: () => void;
  onUpdateSettings: (newSettings: Settings) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  settings,
  onClose,
  onUpdateSettings,
}) => {
  if (!isOpen) return null;

  const toggle = (key: keyof Settings) => {
    onUpdateSettings({
      ...settings,
      [key]: !settings[key],
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/50">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            Configurações do Jogo
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Validate Values */}
          <div className="flex items-start justify-between gap-4 p-3.5 bg-slate-800/50 rounded-2xl border border-slate-700/50">
            <div className="flex gap-3">
              <div className="p-2 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-200">
                  Validar valores preenchidos
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Destaca erros em vermelho se o número inserido for incorreto.
                </p>
              </div>
            </div>
            <button
              onClick={() => toggle('validateValues')}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                settings.validateValues ? 'bg-indigo-600' : 'bg-slate-700'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  settings.validateValues ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Auto Fill Candidates */}
          <div className="flex items-start justify-between gap-4 p-3.5 bg-slate-800/50 rounded-2xl border border-slate-700/50">
            <div className="flex gap-3">
              <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-200">
                  Preencher possibilidades automaticamente
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Calcula e exibe automaticamente todas as anotações possíveis para células vazias.
                </p>
              </div>
            </div>
            <button
              onClick={() => toggle('autoFillCandidates')}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                settings.autoFillCandidates ? 'bg-indigo-600' : 'bg-slate-700'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  settings.autoFillCandidates ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Auto Remove Candidates */}
          <div className="flex items-start justify-between gap-4 p-3.5 bg-slate-800/50 rounded-2xl border border-slate-700/50">
            <div className="flex gap-3">
              <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Filter className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-200">
                  Remover anotações conflitantes
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Remove automaticamente anotações das células da mesma linha, coluna e bloco ao inserir um número.
                </p>
              </div>
            </div>
            <button
              onClick={() => toggle('autoRemoveCandidates')}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                settings.autoRemoveCandidates ? 'bg-indigo-600' : 'bg-slate-700'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  settings.autoRemoveCandidates ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Highlight Matching Numbers */}
          <div className="flex items-start justify-between gap-4 p-3.5 bg-slate-800/50 rounded-2xl border border-slate-700/50">
            <div className="flex gap-3">
              <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <Highlighter className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-200">
                  Destacar números iguais
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Realça visualmente outras células que contêm o mesmo número da célula selecionada.
                </p>
              </div>
            </div>
            <button
              onClick={() => toggle('highlightMatching')}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                settings.highlightMatching ? 'bg-indigo-600' : 'bg-slate-700'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  settings.highlightMatching ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/50 flex justify-end">
          <button
            onClick={onClose}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors shadow-lg shadow-indigo-600/30"
          >
            <Check className="w-4 h-4" />
            Concluído
          </button>
        </div>
      </div>
    </div>
  );
};
