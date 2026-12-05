// Seeded PRNG using Mulberry32
export function createPRNG(seed: number) {
  let s = seed >>> 0;
  return function () {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), s | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function dateToSeed(dateStr: string): number {
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    const char = dateStr.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return hash >>> 0;
}

export type Difficulty = 'Fácil' | 'Médio' | 'Difícil';

export interface DayConfig {
  dayName: string;
  difficulty: Difficulty;
  cluesCount: number;
}

export const DAY_CONFIGS: Record<number, DayConfig> = {
  0: { dayName: 'Domingo', difficulty: 'Difícil', cluesCount: 28 },
  1: { dayName: 'Segunda-feira', difficulty: 'Fácil', cluesCount: 42 },
  2: { dayName: 'Terça-feira', difficulty: 'Médio', cluesCount: 35 },
  3: { dayName: 'Quarta-feira', difficulty: 'Médio', cluesCount: 34 },
  4: { dayName: 'Quinta-feira', difficulty: 'Médio', cluesCount: 34 },
  5: { dayName: 'Sexta-feira', difficulty: 'Fácil', cluesCount: 40 },
  6: { dayName: 'Sábado', difficulty: 'Difícil', cluesCount: 28 },
};

export type Board = number[][]; // 9x9, 0 = empty

export interface DailySudoku {
  dateStr: string;
  dayName: string;
  difficulty: Difficulty;
  initialBoard: Board;
  solution: Board;
}

// Check if placing num at board[row][col] is valid
export function isValidPlace(board: Board, row: number, col: number, num: number): boolean {
  for (let i = 0; i < 9; i++) {
    if (i !== col && board[row][i] === num) return false;
    if (i !== row && board[i][col] === num) return false;
  }

  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const curR = startRow + r;
      const curC = startCol + c;
      if ((curR !== row || curC !== col) && board[curR][curC] === num) {
        return false;
      }
    }
  }
  return true;
}

// Solve board using backtracking
export function solveSudoku(board: Board): boolean {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === 0) {
        for (let num = 1; num <= 9; num++) {
          if (isValidPlace(board, r, c, num)) {
            board[r][c] = num;
            if (solveSudoku(board)) return true;
            board[r][c] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
}

// Count solutions (up to limit) to check uniqueness
function countSolutions(board: Board, count = { value: 0 }, limit = 2): number {
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === 0) {
        for (let num = 1; num <= 9; num++) {
          if (isValidPlace(board, r, c, num)) {
            board[r][c] = num;
            countSolutions(board, count, limit);
            board[r][c] = 0;
            if (count.value >= limit) return count.value;
          }
        }
        return count.value;
      }
    }
  }
  count.value++;
  return count.value;
}

// Shuffle an array using PRNG
function shuffle<T>(array: T[], rng: () => number): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

// Generate full valid solution board
function generateFullBoard(rng: () => number): Board {
  const board: Board = Array.from({ length: 9 }, () => Array(9).fill(0));

  // Helper with shuffled numbers
  function fill(r: number, c: number): boolean {
    if (r === 9) return true;
    const nextR = c === 8 ? r + 1 : r;
    const nextC = c === 8 ? 0 : c + 1;

    const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9], rng);
    for (const num of nums) {
      if (isValidPlace(board, r, c, num)) {
        board[r][c] = num;
        if (fill(nextR, nextC)) return true;
        board[r][c] = 0;
      }
    }
    return false;
  }

  fill(0, 0);
  return board;
}

export function generateDailySudoku(dateStr: string): DailySudoku {
  const date = new Date(dateStr + 'T00:00:00');
  const dayOfWeek = date.getDay(); // 0 = Sunday
  const config = DAY_CONFIGS[dayOfWeek] || DAY_CONFIGS[1];

  const seed = dateToSeed(dateStr);
  const rng = createPRNG(seed);

  const solution = generateFullBoard(rng);
  
  // Clone solution to create initial board
  const initialBoard: Board = solution.map(row => [...row]);

  // Create list of all 81 cell positions
  const positions: [number, number][] = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      positions.push([r, c]);
    }
  }
  const shuffledPositions = shuffle(positions, rng);

  let currentClues = 81;
  const targetClues = config.cluesCount;

  for (const [r, c] of shuffledPositions) {
    if (currentClues <= targetClues) break;

    const temp = initialBoard[r][c];
    initialBoard[r][c] = 0;

    // Verify if board still has unique solution
    const copyForSolve = initialBoard.map(row => [...row]);
    if (countSolutions(copyForSolve, { value: 0 }, 2) !== 1) {
      // Not unique, restore
      initialBoard[r][c] = temp;
    } else {
      currentClues--;
    }
  }

  return {
    dateStr,
    dayName: config.dayName,
    difficulty: config.difficulty,
    initialBoard,
    solution,
  };
}

// Calculate possibilities / candidates for all empty cells on a board
export function calculateCandidates(board: Board): number[][][] {
  const candidates: number[][][] = Array.from({ length: 9 }, () =>
    Array.from({ length: 9 }, () => [])
  );

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === 0) {
        const valid: number[] = [];
        for (let num = 1; num <= 9; num++) {
          if (isValidPlace(board, r, c, num)) {
            valid.push(num);
          }
        }
        candidates[r][c] = valid;
      }
    }
  }

  return candidates;
}
