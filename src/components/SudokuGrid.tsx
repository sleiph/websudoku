import React from 'react';
import { Settings } from '../types/game';

interface SudokuGridProps {
  board: number[][];
  initialBoard: number[][];
  candidates: number[][][];
  selectedCell: [number, number] | null;
  activeDigit?: number | null;
  errors: boolean[][];
  settings: Settings;
  onSelectCell: (row: number, col: number) => void;
}

export const SudokuGrid: React.FC<SudokuGridProps> = ({
  board,
  initialBoard,
  candidates,
  selectedCell,
  activeDigit,
  errors,
  settings,
  onSelectCell,
}) => {
  // Value of the currently selected cell
  const selectedCellValue = selectedCell ? board[selectedCell[0]][selectedCell[1]] : 0;
  // Target digit to highlight across the board
  const targetDigit = selectedCellValue > 0 ? selectedCellValue : activeDigit || 0;

  return (
    <div className="w-full max-w-xl mx-auto px-4 my-2">
      <div className="aspect-square w-full max-w-[480px] mx-auto bg-slate-900 rounded-2xl p-1.5 sm:p-2 border-2 border-slate-700/80 shadow-2xl overflow-hidden select-none">
        <div className="grid grid-cols-9 grid-rows-9 h-full w-full bg-slate-950 rounded-xl overflow-hidden border border-slate-800">
          {board.map((row, r) =>
            row.map((val, c) => {
              const isInitial = initialBoard[r][c] !== 0;
              const isSelected = selectedCell?.[0] === r && selectedCell?.[1] === c;

              // Check same row, col, or 3x3 box
              const isSameRow = selectedCell?.[0] === r;
              const isSameCol = selectedCell?.[1] === c;
              const isSameBox =
                selectedCell &&
                Math.floor(selectedCell[0] / 3) === Math.floor(r / 3) &&
                Math.floor(selectedCell[1] / 3) === Math.floor(c / 3);

              const isSameGroup = selectedCell && (isSameRow || isSameCol || isSameBox);

              // Check if cell value matches the target digit
              const isMatchingValue =
                settings.highlightMatching !== false &&
                targetDigit > 0 &&
                val === targetDigit &&
                !isSelected;

              const isError = errors[r][c];
              const cellCandidates = candidates[r][c] || [];

              // Borders for 3x3 blocks
              const borderRight =
                (c + 1) % 3 === 0 && c !== 8
                  ? 'border-r-2 border-r-slate-600'
                  : 'border-r border-r-slate-800/80';
              const borderBottom =
                (r + 1) % 3 === 0 && r !== 8
                  ? 'border-b-2 border-b-slate-600'
                  : 'border-b border-b-slate-800/80';

              // Background & Ring styling
              let bgClass = 'bg-slate-900';
              if (isSelected) {
                bgClass =
                  'bg-indigo-600 text-white font-extrabold shadow-xl ring-4 ring-indigo-400 z-30 scale-[1.03]';
              } else if (isError) {
                bgClass = 'bg-rose-950/70 text-rose-300 font-bold border-rose-500/60 z-10';
              } else if (isMatchingValue) {
                bgClass =
                  'bg-indigo-950/90 text-amber-300 border-2 border-amber-400 font-black shadow-xl shadow-amber-500/20 z-20 scale-[1.03]';
              } else if (isSameGroup) {
                bgClass = 'bg-slate-800/80';
              }

              // Text color styling
              let textClass = 'text-slate-100';
              if (isMatchingValue) {
                textClass = 'text-amber-300 font-black';
              } else if (isInitial) {
                textClass = isSelected
                  ? 'text-white font-black'
                  : 'text-slate-100 font-black';
              } else if (val !== 0) {
                textClass = isError
                  ? 'text-rose-400 font-bold'
                  : isSelected
                  ? 'text-white font-black'
                  : 'text-indigo-400 font-semibold';
              }

              return (
                <div
                  key={`${r}-${c}`}
                  onClick={() => onSelectCell(r, c)}
                  className={`relative flex items-center justify-center cursor-pointer transition-all duration-150 ${borderRight} ${borderBottom} ${bgClass}`}
                >
                  {val !== 0 ? (
                    <span className={`text-xl sm:text-2xl md:text-3xl leading-none ${textClass}`}>
                      {val}
                    </span>
                  ) : (
                    // 3x3 candidate notes grid
                    <div className="grid grid-cols-3 grid-rows-3 w-full h-full p-0.5 pointer-events-none">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => {
                        const hasCandidate = cellCandidates.includes(num);
                        const isMatchingCandidate =
                          settings.highlightMatching !== false &&
                          targetDigit > 0 &&
                          num === targetDigit &&
                          hasCandidate;

                        return (
                          <div
                            key={num}
                            className="flex items-center justify-center text-[9px] sm:text-[11px] leading-none font-medium"
                          >
                            {hasCandidate ? (
                              isMatchingCandidate ? (
                                <span className="bg-amber-400 text-slate-950 font-black rounded-full w-3.5 h-3.5 flex items-center justify-center shadow-md">
                                  {num}
                                </span>
                              ) : (
                                <span className="text-slate-400">{num}</span>
                              )
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
