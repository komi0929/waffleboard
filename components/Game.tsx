"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { getInitialBoard, getFlippableDiscs, getAllValidMoves, getBestMove, hexToPixel } from '../utils/gameLogic';
import { CellState, Player } from '../types';
import HexBlock from './Bubble';

export default function Game() {
  const [board, setBoard] = useState<CellState[]>(getInitialBoard());
  const [currentPlayer, setCurrentPlayer] = useState<Player>('P1'); // P1 starts
  const [gameStatus, setGameStatus] = useState<'PLAYING' | 'PASS' | 'GAMEOVER'>('PLAYING');
  const [lastMoveId, setLastMoveId] = useState<string | null>(null);
  const [cpuTarget, setCpuTarget] = useState<{q: number, r: number} | null>(null);
  
  // Calculate Valid Moves for current player
  const validMoves = useMemo(() => {
      if (gameStatus === 'GAMEOVER') return [];
      return getAllValidMoves(board, currentPlayer);
  }, [board, currentPlayer, gameStatus]);

  // Scores
  const p1Score = board.filter(c => c.player === 'P1').length;
  const p2Score = board.filter(c => c.player === 'P2').length;
  const emptyCount = board.filter(c => c.player === null).length;

  // --- Game Loop ---

  // Check Game End / Pass
  useEffect(() => {
      if (emptyCount === 0) {
          setGameStatus('GAMEOVER');
          return;
      }
      
      // If current player has no moves
      if (validMoves.length === 0) {
          // Check if OPPONENT also has no moves
          const opponent = currentPlayer === 'P1' ? 'P2' : 'P1';
          const opponentMoves = getAllValidMoves(board, opponent);
          
          if (opponentMoves.length === 0) {
              setGameStatus('GAMEOVER');
          } else {
              // Pass turn
              setGameStatus('PASS');
              setTimeout(() => {
                  setGameStatus('PLAYING');
                  setCurrentPlayer(prev => prev === 'P1' ? 'P2' : 'P1');
              }, 1500);
          }
      }
  }, [board, currentPlayer, validMoves.length, emptyCount]);

  // CPU Turn
  useEffect(() => {
      if (currentPlayer === 'P2' && gameStatus === 'PLAYING') {
          // 1. Thinking time
          const thinkTimer = setTimeout(() => {
              const bestMove = getBestMove(board, 'P2');
              
              if (bestMove) {
                  // 2. Show target (visual feedback)
                  setCpuTarget({ q: bestMove.q, r: bestMove.r });

                  // 3. Execute move after showing target
                  const moveTimer = setTimeout(() => {
                      executeMove(bestMove.q, bestMove.r, 'P2');
                      setCpuTarget(null);
                  }, 800); // Show target for 0.8s

                  return () => clearTimeout(moveTimer);
              }
          }, 600); // Think for 0.6s
          
          return () => clearTimeout(thinkTimer);
      }
  }, [currentPlayer, gameStatus, board]);

  // --- Actions ---

  const executeMove = (q: number, r: number, player: Player) => {
      // Get flips
      const flips = getFlippableDiscs(board, q, r, player);
      
      // Audio
      const audio = new Audio('https://codeskulptor-demos.commondatastorage.googleapis.com/pang/pop.mp3');
      audio.volume = 0.4;
      audio.play().catch(() => {});

      setBoard(prev => {
          return prev.map(cell => {
              // Place piece
              if (cell.q === q && cell.r === r) {
                  return { ...cell, player: player, isLastMove: true };
              }
              // Flip pieces
              if (flips.includes(cell.id)) {
                  return { ...cell, player: player, isLastMove: false }; // Clear last move status of others? or keep
              }
              // Clear previous last move indicator
              return { ...cell, isLastMove: false };
          });
      });

      setLastMoveId(`${q},${r}`);
      setCurrentPlayer(prev => prev === 'P1' ? 'P2' : 'P1');
  };

  const handleCellClick = (q: number, r: number) => {
      if (currentPlayer !== 'P1' || gameStatus !== 'PLAYING') return;
      
      const move = validMoves.find(m => m.q === q && m.r === r);
      if (move) {
          executeMove(q, r, 'P1');
      }
  };

  const restartGame = () => {
      setBoard(getInitialBoard());
      setCurrentPlayer('P1');
      setGameStatus('PLAYING');
      setLastMoveId(null);
  };

  return (
    <div className="fixed inset-0 overflow-hidden flex flex-col bg-[#F8F5E6] select-none">
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"></div>

      {/* Header / Scoreboard */}
      <header className="relative z-10 w-full p-4 pt-8 bg-[#8D6E63] shadow-lg border-b-4 border-[#6D4C41] flex justify-between items-center">
          {/* Player 1 (User) */}
          <div className={`flex flex-col items-center p-2 rounded-lg transition-all duration-300 ${currentPlayer === 'P1' ? 'bg-[#FFB74D] scale-110 shadow-md ring-2 ring-white' : 'opacity-70'}`}>
              <span className="text-xs font-bold text-[#3E2723] mb-1">YOU (Plain)</span>
              <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-[#FFE0B2] border-2 border-[#FFA726]"></div>
                  <span className="text-2xl font-black text-[#3E2723]">{p1Score}</span>
              </div>
          </div>

          {/* Game Info */}
          <div className="flex flex-col items-center">
              <h1 className="text-[#EFEBE9] font-black text-lg tracking-wider drop-shadow-md mb-1">WAFFLE REVERSI</h1>
              <div className="bg-[#3E2723] px-3 py-1 rounded-full text-xs text-[#FFCC80] font-bold">
                  {gameStatus === 'PASS' ? 'PASS!' : gameStatus === 'GAMEOVER' ? 'FINISH' : currentPlayer === 'P1' ? 'YOUR TURN' : 'CPU TURN'}
              </div>
          </div>

          {/* Player 2 (CPU) */}
          <div className={`flex flex-col items-center p-2 rounded-lg transition-all duration-300 ${currentPlayer === 'P2' ? 'bg-[#A1887F] scale-110 shadow-md ring-2 ring-white' : 'opacity-70'}`}>
              <span className="text-xs font-bold text-[#EFEBE9] mb-1">CPU (Choco)</span>
              <div className="flex items-center gap-2">
                  <span className="text-2xl font-black text-[#EFEBE9]">{p2Score}</span>
                  <div className="w-6 h-6 rounded-full bg-[#5D4037] border-2 border-[#3E2723]"></div>
              </div>
          </div>
      </header>

      {/* Game Area */}
      <main className="flex-1 relative flex flex-col items-center justify-center">
         {/* Board Container */}
         <div 
            className="relative transition-all duration-500"
            style={{ 
                width: '100%', 
                height: '100%',
                maxHeight: '400px',
                maxWidth: '400px',
            }}
         >
             
             {/* Board Cells */}
             <div className="absolute top-1/2 left-1/2 w-0 h-0">
                 {board.map(cell => {
                     const isMove = validMoves.some(m => m.q === cell.q && m.r === cell.r);
                     const isTarget = cpuTarget?.q === cell.q && cpuTarget?.r === cell.r;
                     return (
                         <HexBlock 
                            key={cell.id} 
                            {...cell} 
                            isValidMove={currentPlayer === 'P1' && isMove}
                            isLastMove={cell.id === lastMoveId}
                            isCpuTarget={isTarget}
                            onClick={() => handleCellClick(cell.q, cell.r)}
                         />
                     );
                 })}
             </div>
         </div>

         {/* Hint Text */}
         <div className="absolute bottom-6 text-[#8D6E63] font-bold text-center opacity-80 bg-[#FFF3E0] px-4 py-2 rounded-full shadow-sm min-h-[40px] flex items-center justify-center">
             {gameStatus === 'PLAYING' && currentPlayer === 'P1' && "タップして挟む"}
             {gameStatus === 'PLAYING' && currentPlayer === 'P2' && "相手が考え中..."}
             {gameStatus === 'PASS' && "置ける場所がありません！"}
             {gameStatus === 'GAMEOVER' && (p1Score > p2Score ? "あなたの勝ち！" : p1Score < p2Score ? "CPUの勝ち..." : "引き分け")}
         </div>
      </main>

      {/* Result Modal */}
      {gameStatus === 'GAMEOVER' && (
         <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-6 animate-appear">
             <div className="bg-[#F8F5E6] border-4 border-[#8D6E63] p-8 rounded-2xl shadow-2xl text-center max-w-sm w-full">
                 <h2 className="text-3xl font-black text-[#5D4037] mb-2 drop-shadow-sm">
                     {p1Score > p2Score ? 'VICTORY!' : 'DEFEAT...'}
                 </h2>
                 <p className="text-[#8D6E63] font-bold mb-6">
                     {p1Score > p2Score ? '美味しいワッフルが焼けました！' : '焦げちゃいました...'}
                 </p>
                 
                 <div className="flex justify-center gap-8 mb-8">
                     <div className="flex flex-col items-center">
                         <div className="text-4xl font-black text-[#FFA726]">{p1Score}</div>
                         <div className="text-xs font-bold text-[#5D4037]">PLAIN</div>
                     </div>
                     <div className="text-2xl font-bold text-[#A1887F] pt-2">-</div>
                     <div className="flex flex-col items-center">
                         <div className="text-4xl font-black text-[#5D4037]">{p2Score}</div>
                         <div className="text-xs font-bold text-[#5D4037]">CHOCO</div>
                     </div>
                 </div>

                 <button
                    onClick={restartGame}
                    className="w-full bg-[#FFB74D] hover:bg-[#FFA726] shadow-[0_4px_0_#F57C00] active:translate-y-1 active:shadow-none font-bold py-4 rounded-xl text-xl text-white transition-all"
                 >
                     RETRY
                 </button>
             </div>
         </div>
      )}
    </div>
  );
}
