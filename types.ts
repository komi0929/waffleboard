export interface HexCoordinate {
  q: number;
  r: number;
  s: number;
}

export type Player = 'P1' | 'P2'; // P1: Plain (User), P2: Choco (CPU)

export interface CellState {
  id: string; // "q,r"
  q: number;
  r: number;
  player: Player | null; // Occupied by player
  isLastMove?: boolean; // Highlight the last placed piece
  isCorner?: boolean; // Is this a strategic corner?
}

// Fixed dimensions
export const HEX_SIZE = 32; // Increased size for better visibility
export const GRID_RADIUS = 3; // Reduced radius (37 cells) for faster matches