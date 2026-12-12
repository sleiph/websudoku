import { useState, useEffect, useCallback } from 'react';
import { useSudokuGame } from './hooks/useSudokuGame';
import { Header } from './components/Header';
import { SudokuGrid } from './components/SudokuGrid';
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
      setActiveDigit(val > 0 ? val : null);
    } else {
      setActiveDigit(null);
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
      setActiveDigit(val > 0 ? val : null);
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
      } else if (!e.ctrlKey && !e.metaKey && (e.key === 'a' || e.key === 'A')) {
        fillAllCandidates();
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
        setActiveDigit(nextVal > 0 ? nextVal : null);
      }
    },
    [
      isSettingsOpen,
      isDatePickerOpen,
      handleSetNumber,
      clearCell,
      setIsNotesMode,
      fillAllCandidates,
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
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between py-2 sm:py-4 font-sans select-none">
      <div className="w-full max-w-xl mx-auto flex flex-col justify-between flex-1 gap-2 sm:gap-3">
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

        {/* Game Controls & Keypad */}
        <Controls
          isNotesMode={isNotesMode}
          canUndo={history.length > 0 && !isCompleted}
          onToggleNotes={() => setIsNotesMode((prev) => !prev)}
          onUndo={undo}
          onClear={clearCell}
          onSetNumber={handleSetNumber}
          onAutoCandidates={fillAllCandidates}
          digitStatuses={digitStatuses}
          selectedDigit={currentHighlightDigit}
        />
      </div>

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
