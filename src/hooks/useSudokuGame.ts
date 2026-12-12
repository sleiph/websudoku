import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  generateDailySudoku,
  calculateCandidates,
  DailySudoku,
} from '../utils/sudoku';
import { Settings, DEFAULT_SETTINGS, SavedGameState, DigitStatus } from '../types/game';
import confetti from 'canvas-confetti';

export function getTodayDateStr(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const SETTINGS_KEY = 'websudoku_settings';

export function useSudokuGame(initialDateStr?: string) {
  const [dateStr, setDateStr] = useState<string>(initialDateStr || getTodayDateStr());
  const [dailyData, setDailyData] = useState<DailySudoku>(() => generateDailySudoku(dateStr));

  // Settings
  const [settings, setSettings] = useState<Settings>(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          validateValues: parsed.validateValues ?? DEFAULT_SETTINGS.validateValues,
          autoFillCandidates: parsed.autoFillCandidates ?? DEFAULT_SETTINGS.autoFillCandidates,
          autoRemoveCandidates: parsed.autoRemoveCandidates ?? DEFAULT_SETTINGS.autoRemoveCandidates,
          highlightMatching: parsed.highlightMatching ?? DEFAULT_SETTINGS.highlightMatching,
          darkMode: parsed.darkMode ?? DEFAULT_SETTINGS.darkMode,
        };
      }
      return DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });
  const previousAutoFillCandidates = useRef(settings.autoFillCandidates);

  // State
  const [board, setBoard] = useState<number[][]>(() =>
    dailyData.initialBoard.map((row) => [...row])
  );
  const [candidates, setCandidates] = useState<number[][][]>(() =>
    Array.from({ length: 9 }, () => Array.from({ length: 9 }, () => []))
  );
  const [selectedCell, setSelectedCell] = useState<[number, number] | null>(null);
  const [isNotesMode, setIsNotesMode] = useState<boolean>(false);
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [history, setHistory] = useState<Array<{ board: number[][]; candidates: number[][][] }>>([]);
  const [loadedDateStr, setLoadedDateStr] = useState<string | null>(null);

  // Save settings on change
  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  // Load game state when dateStr changes
  useEffect(() => {
    const data = generateDailySudoku(dateStr);
    setDailyData(data);
    setSelectedCell(null);
    setHistory([]);

    const stateKey = `websudoku_state_${dateStr}`;
    let loaded = false;

    try {
      const savedState = localStorage.getItem(stateKey);
      if (savedState) {
        const parsed: SavedGameState = JSON.parse(savedState);
        if (parsed.board && parsed.board.length === 9) {
          setBoard(parsed.board);
          setCandidates(parsed.candidates || Array.from({ length: 9 }, () => Array.from({ length: 9 }, () => [])));
          setTimerSeconds(parsed.timerSeconds || 0);
          setIsCompleted(parsed.isCompleted || false);
          loaded = true;
        }
      }
    } catch {
      // ignore
    }

    if (!loaded) {
      const newBoard = data.initialBoard.map((row) => [...row]);
      setBoard(newBoard);
      setCandidates(Array.from({ length: 9 }, () => Array.from({ length: 9 }, () => [])));
      setTimerSeconds(0);
      setIsCompleted(false);

      if (settings.autoFillCandidates) {
        setCandidates(calculateCandidates(newBoard));
      }
    }

    setLoadedDateStr(dateStr);
  }, [dateStr]);

  // Save game state to localStorage on board/candidates/timer change
  useEffect(() => {
    // Wait until the current day's saved state has been loaded before writing.
    if (loadedDateStr !== dateStr) return;

    const stateKey = `websudoku_state_${dateStr}`;
    const payload: SavedGameState = {
      dateStr,
      board,
      candidates,
      isCompleted,
      timerSeconds,
    };
    try {
      localStorage.setItem(stateKey, JSON.stringify(payload));
    } catch {
      // ignore
    }
  }, [dateStr, loadedDateStr, board, candidates, isCompleted, timerSeconds]);

  // Timer interval
  useEffect(() => {
    if (isCompleted) return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isCompleted]);

  // Auto-fill candidates if setting is toggled on
  useEffect(() => {
    const wasEnabled = previousAutoFillCandidates.current;
    previousAutoFillCandidates.current = settings.autoFillCandidates;

    if (!wasEnabled && settings.autoFillCandidates && !isCompleted) {
      setCandidates(calculateCandidates(board));
    }
  }, [settings.autoFillCandidates]);

  // Helper to push history
  const pushHistory = useCallback(() => {
    setHistory((prev) => [
      ...prev.slice(-20), // limit history stack to 20
      {
        board: board.map((r) => [...r]),
        candidates: candidates.map((r) => r.map((c) => [...c])),
      },
    ]);
  }, [board, candidates]);

  // Undo action
  const undo = useCallback(() => {
    if (history.length === 0 || isCompleted) return;
    const last = history[history.length - 1];
    setHistory((prev) => prev.slice(0, prev.length - 1));
    setBoard(last.board);
    setCandidates(last.candidates);
  }, [history, isCompleted]);

  // Input number into selected cell
  const setNumber = useCallback(
    (digit: number) => {
      if (!selectedCell || isCompleted) return;
      const [r, c] = selectedCell;

      // Cannot modify initial clue cell
      if (dailyData.initialBoard[r][c] !== 0) return;

      pushHistory();

      if (isNotesMode) {
        // Pencil mark mode: toggle digit in candidate list
        setCandidates((prev) => {
          const newCand = prev.map((row) => row.map((cell) => [...cell]));
          const currentList = newCand[r][c];
          if (currentList.includes(digit)) {
            newCand[r][c] = currentList.filter((d) => d !== digit).sort();
          } else {
            newCand[r][c] = [...currentList, digit].sort((a, b) => a - b);
          }
          return newCand;
        });
      } else {
        // Normal digit entry
        const currentValue = board[r][c];
        const newValue = currentValue === digit ? 0 : digit;

        const newBoard = board.map((row) => [...row]);
        newBoard[r][c] = newValue;
        setBoard(newBoard);

        // Clear notes for this cell
        setCandidates((prev) => {
          const newCand = prev.map((row) => row.map((cell) => [...cell]));
          newCand[r][c] = [];

          // Auto-remove candidates from row, col, and block if setting is active
          if (settings.autoRemoveCandidates && newValue !== 0) {
            const startR = Math.floor(r / 3) * 3;
            const startC = Math.floor(c / 3) * 3;

            for (let i = 0; i < 9; i++) {
              // Row & Col
              newCand[r][i] = newCand[r][i].filter((d) => d !== newValue);
              newCand[i][c] = newCand[i][c].filter((d) => d !== newValue);
            }
            // Block
            for (let br = 0; br < 3; br++) {
              for (let bc = 0; bc < 3; bc++) {
                const curR = startR + br;
                const curC = startC + bc;
                newCand[curR][curC] = newCand[curR][curC].filter((d) => d !== newValue);
              }
            }
          }

          if (settings.autoFillCandidates) {
            return calculateCandidates(newBoard);
          }

          return newCand;
        });

        // Check for victory
        let win = true;
        for (let row = 0; row < 9; row++) {
          for (let col = 0; col < 9; col++) {
            if (newBoard[row][col] !== dailyData.solution[row][col]) {
              win = false;
              break;
            }
          }
          if (!win) break;
        }

        if (win) {
          setIsCompleted(true);
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
          });
        }
      }
    },
    [selectedCell, isCompleted, dailyData, pushHistory, isNotesMode, board, settings]
  );

  // Clear cell
  const clearCell = useCallback(() => {
    if (!selectedCell || isCompleted) return;
    const [r, c] = selectedCell;
    if (dailyData.initialBoard[r][c] !== 0) return;

    pushHistory();
    setBoard((prev) => {
      const next = prev.map((row) => [...row]);
      next[r][c] = 0;
      return next;
    });
    setCandidates((prev) => {
      const next = prev.map((row) => row.map((cell) => [...cell]));
      next[r][c] = [];
      return next;
    });
  }, [selectedCell, isCompleted, dailyData, pushHistory]);

  // Fill all candidates automatically
  const fillAllCandidates = useCallback(() => {
    if (isCompleted) return;
    pushHistory();
    setCandidates(calculateCandidates(board));
  }, [board, isCompleted, pushHistory]);

  // Calculate completion status for each digit (1-9)
  const digitStatuses = useMemo<DigitStatus[]>(() => {
    return Array.from({ length: 9 }, (_, idx) => {
      const digit = idx + 1;
      let correctCount = 0;

      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          if (board[r][c] === digit) {
            if (board[r][c] === dailyData.solution[r][c]) {
              correctCount++;
            }
          }
        }
      }

      return {
        digit,
        count: correctCount,
        isComplete: correctCount === 9,
        isCorrectComplete: correctCount === 9,
      };
    });
  }, [board, dailyData.solution]);

  // Check errors for cells (if validation setting is enabled)
  const errors = useMemo<boolean[][]>(() => {
    const errGrid = Array.from({ length: 9 }, () => Array(9).fill(false));
    if (!settings.validateValues) return errGrid;

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        const val = board[r][c];
        if (val !== 0) {
          // Check if invalid according to Sudoku rules or solution
          if (val !== dailyData.solution[r][c]) {
            errGrid[r][c] = true;
          }
        }
      }
    }
    return errGrid;
  }, [board, settings.validateValues, dailyData.solution]);

  // Restart today's game
  const resetGame = useCallback(() => {
    pushHistory();
    const newBoard = dailyData.initialBoard.map((row) => [...row]);
    setBoard(newBoard);
    setCandidates(
      settings.autoFillCandidates
        ? calculateCandidates(newBoard)
        : Array.from({ length: 9 }, () => Array.from({ length: 9 }, () => []))
    );
    setIsCompleted(false);
  }, [dailyData, pushHistory, settings.autoFillCandidates]);

  return {
    dateStr,
    setDateStr,
    dailyData,
    board,
    candidates,
    selectedCell,
    setSelectedCell,
    isNotesMode,
    setIsNotesMode,
    timerSeconds,
    isCompleted,
    settings,
    setSettings,
    history,
    undo,
    setNumber,
    clearCell,
    fillAllCandidates,
    digitStatuses,
    errors,
    resetGame,
  };
}
