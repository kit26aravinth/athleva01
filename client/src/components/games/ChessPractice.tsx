import React, { useState } from 'react';
import { Chess, Square } from 'chess.js';
import { RotateCcw } from 'lucide-react';

const SYMBOLS: Record<string, string> = {
  wp: '♙', wn: '♘', wb: '♗', wr: '♖', wq: '♕', wk: '♔',
  bp: '♟', bn: '♞', bb: '♝', br: '♜', bq: '♛', bk: '♚',
};

export const ChessPractice: React.FC = () => {
  const [game, setGame] = useState(() => new Chess());
  const [selected, setSelected] = useState<Square | null>(null);

  const onSquare = (sq: Square) => {
    if (game.isGameOver() || game.turn() !== 'w') return;
    if (!selected) {
      const p = game.get(sq);
      if (p?.color === 'w') setSelected(sq);
      return;
    }
    const next = new Chess(game.fen());
    try {
      const move = next.move({ from: selected, to: sq, promotion: 'q' });
      if (move) {
        setSelected(null);
        const aiMoves = next.moves();
        if (aiMoves.length > 0 && !next.isGameOver()) {
          next.move(aiMoves[Math.floor(Math.random() * aiMoves.length)]);
        }
        setGame(next);
        return;
      }
    } catch {}
    const p = game.get(sq);
    setSelected(p?.color === 'w' ? sq : null);
  };

  return (
    <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-6 max-w-md mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-[#27e6ff]">Chess vs AI</h3>
        <button
          onClick={() => { setGame(new Chess()); setSelected(null); }}
          className="flex items-center gap-1 px-3 py-1 rounded-lg bg-[#4a14ff] text-xs font-semibold"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>
      <div className="grid grid-cols-8 aspect-square border border-[#4a14ff] rounded-lg overflow-hidden">
        {game.board().map((row, r) =>
          row.map((cell, c) => {
            const sq = `${'abcdefgh'[c]}${8 - r}` as Square;
            const dark = (r + c) % 2 === 1;
            return (
              <button
                key={sq}
                onClick={() => onSquare(sq)}
                className={`flex items-center justify-center text-2xl ${
                  selected === sq ? 'bg-[#27e6ff]/50' : dark ? 'bg-[#1a1f4d]' : 'bg-[#2c3373]'
                }`}
              >
                {cell ? SYMBOLS[`${cell.color}${cell.type}`] : ''}
              </button>
            );
          })
        )}
      </div>
    </div>
  );
};
