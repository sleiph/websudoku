import { useState, useEffect, useCallback } from 'react';
import { useSudokuGame } from './hooks/useSudokuGame';
import { Header } from './components/Header';
import { DigitCounters } from './components/DigitCounters';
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

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isVictoryOpen, setIsVictoryOpen] = useState(false);

  // Show victory modal when game is completed
  useEffect(() => {
    if (isCompleted) {
      setIsVictoryOpen(true);
    }
  }, [isCompleted]);

  // Handle cell click selection
  const handleSelectCell = (row: number, col: number) => {
    setSelectedCell([row, col]);
  };

  // Keyboard navigation & input listeners
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Ignore keyboard if modals are open
      if (isSettingsOpen || isDatePickerOpen) return;

      if (e.key >= '1' && e.key <= '9') {
        const digit = parseInt(e.key, 10);
        setNumber(digit);
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        clearCell();
      } else if (e.key === 'n' || e.key === 'N') {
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
      }
    },
    [
      isSettingsOpen,
      isDatePickerOpen,
      setNumber,
      clearCell,
      setIsNotesMode,
      undo,
      selectedCell,
      setSelectedCell,
    ]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const selectedDigit = selectedCell ? board[selectedCell[0]][selectedCell[1]] : null;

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
          selectedDigit={selectedDigit && selectedDigit > 0 ? selectedDigit : null}
          onSelectDigit={(digit) => setNumber(digit)}
        />

        {/* Sudoku Grid */}
        <SudokuGrid
          board={board}
          initialBoard={dailyData.initialBoard}
          candidates={candidates}
          selectedCell={selectedCell}
          errors={errors}
          settings={settings}
          onSelectCell={handleSelectCell}
        />

        {/* Game Controls */}
        <Controls
          isNotesMode={isNotesMode}
          canUndo={history.length > 0 && !isCompleted}
          onToggleNotes={() => setIsNotesMode((prev) => !prev)}
          onUndo={undo}
          onClear={clearCell}
          onSetNumber={setNumber}
          onAutoCandidates={fillAllCandidates}
        />
      </div>

      {/* Footer copyright / info */}
      <footer className="text-center text-xs text-slate-500 mt-4 px-4">
        Sudoku Diário • Um novo desafio a cada dia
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
