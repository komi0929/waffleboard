import { HexCoordinate, CellState, Player, GRID_RADIUS, HEX_SIZE } from "../types";

// --- Hex Math ---
// Rotated 90 degrees (Flat-topped hex orientation logic creates a Pointy-topped board shape)
export const hexToPixel = (q: number, r: number, size = HEX_SIZE) => {
  const x = size * (3 / 2) * q;
  const y = size * (Math.sqrt(3) * r + (Math.sqrt(3) / 2) * q);
  return { x, y };
};

// Directions in Axial Coordinates (6 neighbors)
const DIRECTIONS = [
    { q: 1, r: 0 }, { q: 1, r: -1 }, { q: 0, r: -1 },
    { q: -1, r: 0 }, { q: -1, r: 1 }, { q: 0, r: 1 }
];

// --- Board Generation ---
export const createBoard = (): CellState[] => {
  const cells: CellState[] = [];
  for (let q = -GRID_RADIUS; q <= GRID_RADIUS; q++) {
    const r1 = Math.max(-GRID_RADIUS, -q - GRID_RADIUS);
    const r2 = Math.min(GRID_RADIUS, -q + GRID_RADIUS);
    for (let r = r1; r <= r2; r++) {
      // Corners identification
      // In Flat-topped orientation (rotated board), corners are top/bottom and sides.
      const s = -q - r;
      
      // True corners: (N,0,-N), (0,N,-N), (-N,N,0), (-N,0,N), (0,-N,N), (N,-N,0)
      const isTrueCorner = (
          (q === GRID_RADIUS && r === 0) || (q === 0 && r === GRID_RADIUS) || (q === -GRID_RADIUS && r === GRID_RADIUS) ||
          (q === -GRID_RADIUS && r === 0) || (q === 0 && r === -GRID_RADIUS) || (q === GRID_RADIUS && r === -GRID_RADIUS)
      );

      cells.push({
        id: `${q},${r}`,
        q,
        r,
        player: null,
        isCorner: isTrueCorner
      });
    }
  }
  return cells;
};

export const getInitialBoard = (): CellState[] => {
    const board = createBoard();
    
    // Simple Diamond setup near center
    const moves = [
        { q: 0, r: -1, p: 'P2' },
        { q: 1, r: -1, p: 'P1' },
        { q: -1, r: 0, p: 'P1' }, 
        { q: 0, r: 0, p: 'P2' },
        { q: -1, r: 1, p: 'P2' },
        { q: 0, r: 1, p: 'P1' },
    ];
    
    // Apply initial pieces
    moves.forEach(m => {
        const cell = board.find(c => c.q === m.q && c.r === m.r);
        if (cell) cell.player = m.p as Player;
    });

    return board;
};

// --- Reversi Logic ---

export const getCell = (board: CellState[], q: number, r: number) => {
    return board.find(c => c.q === q && c.r === r);
};

// Returns a list of cell IDs that would be flipped if player places at (q,r)
export const getFlippableDiscs = (board: CellState[], q: number, r: number, player: Player): string[] => {
    const flippable: string[] = [];
    const opponent = player === 'P1' ? 'P2' : 'P1';

    DIRECTIONS.forEach(dir => {
        let currentQ = q + dir.q;
        let currentR = r + dir.r;
        let potentialFlips: string[] = [];
        let hitOpponent = false;

        while (true) {
            const cell = getCell(board, currentQ, currentR);
            
            // Off board or empty -> invalid line
            if (!cell || cell.player === null) {
                potentialFlips = [];
                break;
            }

            // Hit opponent -> add to potential
            if (cell.player === opponent) {
                hitOpponent = true;
                potentialFlips.push(cell.id);
            }
            
            // Hit self -> Valid line! Stop.
            if (cell.player === player) {
                if (hitOpponent) {
                    flippable.push(...potentialFlips);
                }
                break;
            }

            // Move next
            currentQ += dir.q;
            currentR += dir.r;
        }
    });

    return flippable;
};

export const getAllValidMoves = (board: CellState[], player: Player): { q: number, r: number, flips: string[] }[] => {
    const validMoves: { q: number, r: number, flips: string[] }[] = [];
    
    board.forEach(cell => {
        if (cell.player === null) {
            const flips = getFlippableDiscs(board, cell.q, cell.r, player);
            if (flips.length > 0) {
                validMoves.push({ q: cell.q, r: cell.r, flips });
            }
        }
    });
    
    return validMoves;
};

// --- AI ---
export const getBestMove = (board: CellState[], player: Player): { q: number, r: number } | null => {
    const moves = getAllValidMoves(board, player);
    if (moves.length === 0) return null;

    // Simple AI: Prioritize Corners, then maximize flips
    // 1. Corners
    const cornerMove = moves.find(m => {
        const cell = getCell(board, m.q, m.r);
        return cell?.isCorner;
    });
    if (cornerMove) return cornerMove;

    // 2. Maximize Flips (Greedy)
    moves.sort((a, b) => b.flips.length - a.flips.length);
    
    // Add a little randomness so it's not perfectly predictable
    const topMoves = moves.slice(0, 3); // Pick from top 3
    const randomIdx = Math.floor(Math.random() * topMoves.length);
    return topMoves[randomIdx];
};