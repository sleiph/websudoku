import { useState, useEffect, useCallback } from 'react';
import { useSudokuGame } from './hooks/useSudokuGame';
import { Header } from './components/Header';
import { DigitCounters } from './components/DigitCounters';
import { SudokuGrid } from './components/SudokuGrid';
import { DraftModeToggle } from './components/DraftModeToggle';
import { Controls } from './components/Controls';
import { SettingsModal } from './components/SettingsModal';
import { VictoryModal } from './components/VictoryModal';
import { DatePickerModal } from './components/DatePickerModal';

export function App() {
  const {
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
  } = useSudokuGame();

  const [activeDigit, setActiveDigit] = useState<number | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isVictoryOpen, setIsVictoryOpen] = useState(false);

  // Update active digit whenever selected cell changes
  useEffect(() => {
    if (selectedCell) {
      const val = board[selectedCell[0]][selectedCell[1]];
      if (val > 0) {
        setActiveDigit(val);
      }
    }
  }, [selectedCell, board]);

  // Show victory modal when game is completed
  useEffect(() => {
    if (isCompleted) {
      setIsVictoryOpen(true);
    }
  }, [isCompleted]);

  // Handle cell click selection
  const handleSelectCell = useCallback(
    (row: number, col: number) => {
      setSelectedCell([row, col]);
      const val = board[row][col];
      if (val > 0) {
        setActiveDigit(val);
      }
    },
    [board, setSelectedCell]
  );

  const handleSetNumber = useCallback(
    (digit: number) => {
      setActiveDigit(digit);
      setNumber(digit);
    },
    [setNumber]
  );

  const handleSelectDigitFromCounter = useCallback(
    (digit: number) => {
      setActiveDigit(digit);
      if (selectedCell) {
        setNumber(digit);
      }
    },
    [selectedCell, setNumber]
  );

  // Keyboard navigation & input listeners
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Ignore keyboard if modals are open or user typing in an input
      if (
        isSettingsOpen ||
        isDatePickerOpen ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.key >= '1' && e.key <= '9') {
        const digit = parseInt(e.key, 10);
        handleSetNumber(digit);
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        clearCell();
      } else if (e.key === 'Shift') {
        e.preventDefault();
        setIsNotesMode((prev) => !prev);
      } else if ((e.ctrlKey || e.metaKey) && (e.key === 'z' || e.key === 'Z')) {
        e.preventDefault();
        undo();
      } else if (e.key === 'u' || e.key === 'U') {
        undo();
      } else if (e.key.startsWith('Arrow')) {
        e.preventDefault();
        if (!selectedCell) {
          setSelectedCell([0, 0]);
          return;
        }
        let [r, c] = selectedCell;
        if (e.key === 'ArrowUp') r = Math.max(0, r - 1);
        if (e.key === 'ArrowDown') r = Math.min(8, r + 1);
        if (e.key === 'ArrowLeft') c = Math.max(0, c - 1);
        if (e.key === 'ArrowRight') c = Math.min(8, c + 1);
        setSelectedCell([r, c]);
        const nextVal = board[r][c];
        if (nextVal > 0) setActiveDigit(nextVal);
      }
    },
    [
      isSettingsOpen,
      isDatePickerOpen,
      handleSetNumber,
      clearCell,
      setIsNotesMode,
      undo,
      selectedCell,
      setSelectedCell,
      board,
    ]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const selectedCellValue = selectedCell ? board[selectedCell[0]][selectedCell[1]] : null;
  const currentHighlightDigit =
    selectedCellValue && selectedCellValue > 0 ? selectedCellValue : activeDigit;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between pb-6 font-sans select-none">
      <div>
        {/* Header */}
        <Header
          dateStr={dateStr}
          dayName={dailyData.dayName}
          difficulty={dailyData.difficulty}
          timerSeconds={timerSeconds}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onOpenDatePicker={() => setIsDatePickerOpen(true)}
          onReset={resetGame}
        />

        {/* Digit Counters Bar */}
        <DigitCounters
          statuses={digitStatuses}
          selectedDigit={currentHighlightDigit}
          onSelectDigit={handleSelectDigitFromCounter}
        />

        {/* Sudoku Grid */}
        <SudokuGrid
          board={board}
          initialBoard={dailyData.initialBoard}
          candidates={candidates}
          selectedCell={selectedCell}
          activeDigit={currentHighlightDigit}
          errors={errors}
          settings={settings}
          onSelectCell={handleSelectCell}
        />

        {/* Draft Mode Toggle Card */}
        <DraftModeToggle
          isNotesMode={isNotesMode}
          onToggle={() => setIsNotesMode((prev) => !prev)}
        />

        {/* Game Controls */}
        <Controls
          isNotesMode={isNotesMode}
          canUndo={history.length > 0 && !isCompleted}
          onToggleNotes={() => setIsNotesMode((prev) => !prev)}
          onUndo={undo}
          onClear={clearCell}
          onSetNumber={handleSetNumber}
          onAutoCandidates={fillAllCandidates}
        />
      </div>

      {/* Footer copyright / info */}
      <footer className="text-center text-xs text-slate-500 mt-4 px-4">
        Sudoku Diário • Pressione <kbd className="px-1 py-0.5 bg-slate-800 border border-slate-700 rounded text-[10px] font-mono text-indigo-300">Shift</kbd> para alternar o modo Rascunho
      </footer>

      {/* Modals */}
      <SettingsModal
        isOpen={isSettingsOpen}
        settings={settings}
        onClose={() => setIsSettingsOpen(false)}
        onUpdateSettings={setSettings}
      />

      <DatePickerModal
        isOpen={isDatePickerOpen}
        currentDateStr={dateStr}
        onClose={() => setIsDatePickerOpen(false)}
        onSelectDate={(newDate) => setDateStr(newDate)}
      />

      <VictoryModal
        isOpen={isVictoryOpen}
        timerSeconds={timerSeconds}
        dateStr={dateStr}
        difficulty={dailyData.difficulty}
        onClose={() => setIsVictoryOpen(false)}
      />
    </div>
  );
}

export default App;
