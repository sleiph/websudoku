export interface Settings {
  validateValues: boolean; // Validar valores preenchidos (exibir erros)
  autoFillCandidates: boolean; // Preencher possibilidades automaticamente
  autoRemoveCandidates: boolean; // Remover anotações conflitantes ao inserir número
  highlightMatching: boolean; // Destacar números iguais na grade
  darkMode: boolean; // Tema escuro
}

export const DEFAULT_SETTINGS: Settings = {
  validateValues: true,
  autoFillCandidates: false,
  autoRemoveCandidates: true,
  highlightMatching: true,
  darkMode: true,
};

export interface SavedGameState {
  dateStr: string;
  board: number[][];
  candidates: number[][][];
  isCompleted: boolean;
  timerSeconds: number;
}

export interface DigitStatus {
  digit: number;
  count: number;
  isComplete: boolean;
  isCorrectComplete: boolean;
}
