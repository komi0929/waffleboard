import React, { useMemo } from 'react';
import { GRID_RADIUS, HEX_SIZE } from '../types';
import { hexToPixel } from '../utils/gameLogic';

interface HexProps {
  q: number;
  r: number;
  filled: boolean; // Kept for compatibility, but mainly use player
  player: 'P1' | 'P2' | null;
  isLastMove?: boolean;
  isCorner?: boolean;
  isValidMove?: boolean;
  isCpuTarget?: boolean;
  onClick?: () => void;
}

const HexBlock: React.FC<HexProps> = ({ q, r, player, isLastMove, isCorner, isValidMove, isCpuTarget, onClick }) => {
  const { x, y } = useMemo(() => hexToPixel(q, r, HEX_SIZE), [q, r]);
  
  // Board Slot Style
  let boardClass = "wood-texture-board"; 
  if (isCorner) {
      boardClass = "bg-[#3E2723] shadow-[inset_0_0_10px_rgba(0,0,0,0.8)] border-2 border-[#D7CCC8]/20";
  } else {
      boardClass = "wood-texture-board";
  }
  
  if (isCpuTarget) {
      // Highlight target for CPU
      boardClass = "bg-[#D7CCC8] shadow-[0_0_15px_rgba(161,136,127,0.8)] border-2 border-[#A1887F] animate-pulse";
  }

  // Interaction
  const cursorClass = isValidMove ? "cursor-pointer" : "";

  // Player Piece Style
  let pieceClass = "scale-0 opacity-0";
  let innerPieceStyle = {};
  
  if (player === 'P1') { // Plain (User)
      pieceClass = "scale-100 opacity-100";
      innerPieceStyle = {
          background: "radial-gradient(circle at 30% 30%, #FFF8E1, #FFE0B2, #FFB74D)",
          boxShadow: "2px 2px 4px rgba(0,0,0,0.3)"
      };
  } else if (player === 'P2') { // Choco (CPU)
      pieceClass = "scale-100 opacity-100";
      innerPieceStyle = {
          background: "radial-gradient(circle at 30% 30%, #A1887F, #5D4037, #3E2723)",
          boxShadow: "2px 2px 4px rgba(0,0,0,0.4)"
      };
  } else if (isValidMove) {
      // Ghost piece for valid move
      pieceClass = "scale-75 opacity-40 animate-pulse";
      innerPieceStyle = {
          background: "rgba(255, 255, 255, 0.3)",
          border: "2px dashed rgba(255,255,255,0.6)"
      };
  }

  const size = HEX_SIZE * 2;

  return (
    <div
      className={`absolute flex items-center justify-center transition-transform duration-300 ${cursorClass}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        marginLeft: `-${size / 2}px`,
        marginTop: `-${size / 2}px`,
        transform: `translate(${x}px, ${y}px)`,
        zIndex: isLastMove ? 10 : 1
      }}
      onClick={onClick}
    >
      {/* Board Hole */}
      <div 
        className={`absolute w-[90%] h-[90%] rounded-full flex items-center justify-center ${boardClass} transition-colors duration-200`}
      >
          {isCorner && !player && !isCpuTarget && <span className="text-[8px] text-[#D7CCC8]/30 font-bold">★</span>}
      </div>

      {/* Waffle Piece (The Disc) */}
      <div 
         className={`relative w-[85%] h-[85%] rounded-full transition-all duration-500 ease-out transform ${pieceClass}`}
         style={innerPieceStyle}
      >
          {/* Waffle Grid Texture on Piece */}
          {(player) && (
             <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] rounded-full bg-cover"></div>
          )}
          
          {/* Last Move Indicator (Ring Pulse) */}
          {isLastMove && (
              <>
                  <div className="absolute inset-0 rounded-full border-2 border-white opacity-80"></div>
                  <div className="absolute inset-[-4px] rounded-full border-2 border-white animate-ripple"></div>
              </>
          )}
      </div>
    </div>
  );
};

export default React.memo(HexBlock);