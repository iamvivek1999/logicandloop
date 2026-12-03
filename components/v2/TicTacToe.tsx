"use client";

/**
 * Footer tic-tac-toe on a wooden board. The visitor plays X, the site plays O.
 * Marks are branded into the wood like hot iron: each stroke burns in glowing
 * orange, throws a few sparks, then cools to dark engraved iron.
 * The board art is one SVG (procedural wood grain, no image files).
 */
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@/lib/site";

type Cell = "X" | "O" | null;
const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
] as const;

function winner(b: Cell[]) {
  for (const l of LINES) {
    const [a, c, d] = l;
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return { who: b[a]!, line: l };
  }
  return null;
}

function minimax(b: Cell[], turn: "X" | "O", depth = 0): number {
  const w = winner(b);
  if (w) return w.who === "O" ? 10 - depth : depth - 10;
  if (b.every(Boolean)) return 0;
  const scores: number[] = [];
  b.forEach((c, i) => {
    if (c) return;
    b[i] = turn;
    scores.push(minimax(b, turn === "O" ? "X" : "O", depth + 1));
    b[i] = null;
  });
  return turn === "O" ? Math.max(...scores) : Math.min(...scores);
}

/** Strong but beatable: always takes a win, usually blocks, sometimes wanders. */
function cpuMove(b: Cell[]): number {
  const free = b.map((c, i) => (c ? -1 : i)).filter((i) => i >= 0);
  const tryFor = (who: "X" | "O") =>
    free.find((i) => {
      const t = [...b];
      t[i] = who;
      return winner(t)?.who === who;
    });
  const win = tryFor("O");
  if (win !== undefined) return win;
  const block = tryFor("X");
  if (block !== undefined && Math.random() < 0.85) return block;
  if (Math.random() < 0.35) return free[Math.floor(Math.random() * free.length)];
  let best = free[0];
  let bestScore = -Infinity;
  for (const i of free) {
    const t = [...b];
    t[i] = "O";
    const s = minimax(t, "X", 1);
    if (s > bestScore) {
      bestScore = s;
      best = i;
    }
  }
  return best;
}

// Grid geometry in board units (the board SVG is 440 x 440).
const G0 = 84;
const G1 = 356;
const CELL = (G1 - G0) / 3;

export default function TicTacToe() {
  const [board, setBoard] = useState<Cell[]>(Array(9).fill(null));
  const [thinking, setThinking] = useState(false);
  const [score, setScore] = useState({ you: 0, us: 0, draw: 0 });
  const [round, setRound] = useState(0);
  const counted = useRef(false);

  const w = winner(board);
  const full = board.every(Boolean);
  const over = !!w || full;

  useEffect(() => {
    if (!over || counted.current) return;
    counted.current = true;
    setScore((s) => (w ? (w.who === "X" ? { ...s, you: s.you + 1 } : { ...s, us: s.us + 1 }) : { ...s, draw: s.draw + 1 }));
  }, [over, w]);

  const play = useCallback(
    (i: number) => {
      if (board[i] || over || thinking) return;
      const next = [...board];
      next[i] = "X";
      setBoard(next);
      if (winner(next) || next.every(Boolean)) return;
      setThinking(true);
      // Wait for the X to finish burning in before O answers.
      window.setTimeout(() => {
        setBoard((cur) => {
          const t = [...cur];
          t[cpuMove(t)] = "O";
          return t;
        });
        setThinking(false);
      }, 900);
    },
    [board, over, thinking],
  );

  const reset = () => {
    counted.current = false;
    setBoard(Array(9).fill(null));
    setRound((r) => r + 1);
  };

  const status = w
    ? w.who === "X"
      ? "You win. Now let's fix something real."
      : "Logic wins this round. Rematch?"
    : full
      ? "A draw. Rematch?"
      : thinking
        ? "Logic & Loop is thinking…"
        : board.some(Boolean)
          ? "Your move."
          : "You're X. Tap a square to start.";

  const host = new URL(site.url).host;

  return (
    <div className="ttt">
      <div className="ttt__board" key={round}>
        <BoardArt host={host} />
        <div
          className="ttt__grid"
          style={{ left: `${(G0 / 440) * 100}%`, top: `${((G0 - 4) / 440) * 100}%`, width: `${((G1 - G0) / 440) * 100}%`, height: `${((G1 - G0) / 440) * 100}%` }}
          role="group"
          aria-label="Tic-tac-toe board, 3 by 3"
        >
          {board.map((c, i) => (
            <button
              key={i}
              type="button"
              className="ttt__cell"
              onClick={() => play(i)}
              disabled={!!c || over || thinking}
              aria-label={`Row ${Math.floor(i / 3) + 1}, column ${(i % 3) + 1}: ${c ?? "empty"}`}
            >
              {c && <Mark kind={c} />}
            </button>
          ))}
          {w && <WinLine line={w.line} />}
        </div>
      </div>
      <div className="ttt__bar">
        <p className="ttt__status" aria-live="polite">{status}</p>
        <p className="ttt__score">
          <span>You {score.you}</span>
          <span>Us {score.us}</span>
          <span>Draws {score.draw}</span>
        </p>
        {over && (
          <button type="button" className="ttt__again" onClick={reset}>
            Play again
          </button>
        )}
      </div>
    </div>
  );
}

/** One branded mark. Three layers per stroke: lit lower lip, iron groove, hot glow on top. */
function Mark({ kind }: { kind: "X" | "O" }) {
  const strokes = kind === "X" ? ["M24 24 L76 76", "M76 24 L24 76"] : ["M50 22 a28 28 0 1 1 -0.01 0"];
  const len = kind === "X" ? 74 : 176;
  return (
    <svg className={`mark mark--${kind}`} viewBox="0 0 100 100" aria-hidden="true">
      {strokes.map((d, n) => {
        const st = { "--len": len, "--delay": `${n * 0.32}s` } as CSSProperties;
        return (
          <g key={n} style={st}>
            <path className="mark__scorch" d={d} />
            <path className="mark__lip" d={d} />
            <path className="mark__groove" d={d} />
            <path className="mark__core" d={d} />
            <path className="mark__hot" d={d} />
          </g>
        );
      })}
      <g className="mark__sparks" style={{ "--delay": kind === "X" ? "0.32s" : "0s" } as CSSProperties}>
        {[0, 1, 2, 3, 4, 5, 6].map((s) => (
          <circle key={s} cx={kind === "X" ? 30 : 50} cy={kind === "X" ? 70 : 22} r="1.4" style={{ "--a": `${s * 51 + 10}deg` } as CSSProperties} />
        ))}
      </g>
    </svg>
  );
}

function WinLine({ line }: { line: readonly number[] }) {
  const c = (i: number) => [((i % 3) + 0.5) * (100 / 3), (Math.floor(i / 3) + 0.5) * (100 / 3)];
  const [x1, y1] = c(line[0]);
  const [x2, y2] = c(line[2]);
  const dx = (x2 - x1) * 0.16;
  const dy = (y2 - y1) * 0.16;
  const d = `M${x1 - dx} ${y1 - dy} L${x2 + dx} ${y2 + dy}`;
  return (
    <svg className="ttt__win" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <g style={{ "--len": 130, "--delay": "0.15s" } as CSSProperties}>
        <path className="mark__scorch" d={d} />
        <path className="mark__lip" d={d} />
        <path className="mark__groove" d={d} />
        <path className="mark__core" d={d} />
        <path className="mark__hot" d={d} />
      </g>
    </svg>
  );
}

/** The wooden board: frame, rivets, rails with suit pips and gems, raised tile and grid. */
function BoardArt({ host }: { host: string }) {
  const lines = [G0 + CELL, G0 + CELL * 2];
  const top = G0 - 4;
  const star = "M0 -20 Q1.5 -1.5 20 0 Q1.5 1.5 0 20 Q-1.5 1.5 -20 0 Q-1.5 -1.5 0 -20Z";
  return (
    <svg className="ttt__art" viewBox="0 0 440 440" aria-hidden="true">
      <defs>
        <filter id="ttt-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.05" numOctaves="4" seed="11" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.33  0 0 0 0 0.16  1.7 0 0 0 -0.6" result="s" />
          <feComponentTransfer in="s" result="s2">
            <feFuncA type="table" tableValues="0 0.05 0.32 0.04 0.12 0.4 0.06 0.22 0.02 0.3" />
          </feComponentTransfer>
          <feComposite in="s2" in2="SourceGraphic" operator="atop" />
        </filter>
        <filter id="ttt-marble" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.005 0.012" numOctaves="5" seed="4" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.6  0 0 0 0 0.4  0 0 0 0 0.22  2.2 0 0 0 -0.9" result="s" />
          <feComponentTransfer in="s" result="s2">
            <feFuncA type="table" tableValues="0 0 0.38 0 0.05 0 0.3 0 0 0.42 0" />
          </feComponentTransfer>
          <feComposite in="s2" in2="SourceGraphic" operator="atop" />
        </filter>
        <filter id="ttt-lift" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#4a2c12" floodOpacity="0.45" />
        </filter>
        <filter id="ttt-shadow" x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#000" floodOpacity="0.55" />
        </filter>
        <radialGradient id="ttt-burn" cx="50%" cy="50%" r="72%">
          <stop offset="62%" stopColor="#9a4a14" stopOpacity="0" />
          <stop offset="90%" stopColor="#9a4a14" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#6e2f0a" stopOpacity="0.7" />
        </radialGradient>
        <radialGradient id="ttt-rivet" cx="38%" cy="34%" r="70%">
          <stop offset="0%" stopColor="#f2b27a" />
          <stop offset="40%" stopColor="#c0652a" />
          <stop offset="100%" stopColor="#5e2a0c" />
        </radialGradient>
        <radialGradient id="ttt-gem" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#8fc7e8" />
          <stop offset="45%" stopColor="#2f6f93" />
          <stop offset="100%" stopColor="#10334a" />
        </radialGradient>
        <linearGradient id="ttt-iron" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4a4b50" />
          <stop offset="50%" stopColor="#2a2a2e" />
          <stop offset="100%" stopColor="#45464b" />
        </linearGradient>
      </defs>

      {/* Frame */}
      <g filter="url(#ttt-shadow)">
        <rect x="2" y="2" width="436" height="436" rx="5" fill="#dcc6a3" filter="url(#ttt-grain)" />
      </g>
      <rect x="2" y="2" width="436" height="436" rx="5" fill="url(#ttt-burn)" />
      <rect x="2.5" y="2.5" width="435" height="435" rx="5" fill="none" stroke="#7a3d14" strokeWidth="2" opacity="0.7" />
      <rect x="13" y="13" width="414" height="414" rx="3" fill="none" stroke="#fff4e0" strokeOpacity="0.45" strokeWidth="1.5" />
      <rect x="14.5" y="14.5" width="411" height="411" rx="3" fill="none" stroke="#6b3a17" strokeOpacity="0.35" strokeWidth="1" />

      {/* Title, engraved */}
      <text x="220" y="52" textAnchor="middle" className="ttt__title ttt__title--lip">TIC • TAC • TOE</text>
      <text x="220" y="51" textAnchor="middle" className="ttt__title">TIC • TAC • TOE</text>

      {/* Rivets */}
      {[[44, 44], [396, 44], [44, 396], [396, 396]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y + 2.5} r="11" fill="#3b1c08" opacity="0.45" />
          <circle cx={x} cy={y} r="11" fill="url(#ttt-rivet)" />
          <circle cx={x - 3} cy={y - 3.5} r="3" fill="#ffe1c2" opacity="0.6" />
        </g>
      ))}

      {/* Side rails */}
      {[44, 396].map((x) => (
        <g key={x} className="ttt__rail">
          <line x1={x} y1="88" x2={x} y2="352" stroke="#3a3330" strokeWidth="1.3" />
          <path d={`M${x} 86 c-4 -4 -9 -2 -6 -7 c2 -3 5 -2 6 0 c1 -2 4 -3 6 0 c3 5 -2 3 -6 7z`} fill="#3a3330" transform={`translate(0 -2)`} />
          <path d={`M${x} 350 c-5 3 -8 7 -4 9 c2 1 3 0 4 -1 l-1 4 h2 l-1 -4 c1 1 2 2 4 1 c4 -2 1 -6 -4 -9z`} fill="#3a3330" />
          {[150, 172, 268, 290].map((y) => (
            <path key={y} d={`M${x} ${y - 4} l2.5 4 l-2.5 4 l-2.5 -4z`} fill="#3a3330" />
          ))}
          <g transform={`translate(${x} 220)`}>
            <path d="M0 -12 L10.4 -6 L10.4 6 L0 12 L-10.4 6 L-10.4 -6Z" fill="#1c2a33" transform="translate(0 2)" opacity="0.5" />
            <path d="M0 -12 L10.4 -6 L10.4 6 L0 12 L-10.4 6 L-10.4 -6Z" fill="url(#ttt-gem)" stroke="#0c2230" strokeWidth="1" />
            <path d="M-4 -2 L0 -6 L4 -2 L0 5Z" fill="#cfe8f5" opacity="0.75" />
          </g>
        </g>
      ))}

      {/* Raised tile */}
      <g filter="url(#ttt-lift)">
        <rect x="72" y="68" width="296" height="300" rx="14" fill="#d8c3a0" filter="url(#ttt-marble)" />
      </g>
      <rect x="72.5" y="68.5" width="295" height="299" rx="14" fill="none" stroke="#fff3df" strokeOpacity="0.5" />
      <rect x="80" y="76" width="280" height="284" rx="9" fill="none" stroke="#5a4634" strokeOpacity="0.55" strokeWidth="1.1" />

      {/* Grid, engraved: a light lip under a dark groove, with star joints */}
      <g transform="translate(0.8 1.2)" stroke="#fff4e2" strokeOpacity="0.6" strokeWidth="2.4" fill="#fff4e2" fillOpacity="0.5">
        {lines.map((p) => (
          <g key={p}>
            <line x1={p} y1={top + 8} x2={p} y2={top + (G1 - G0) - 8} />
            <line x1={G0 - 2} y1={top + p - G0} x2={G1 + 2} y2={top + p - G0} />
          </g>
        ))}
      </g>
      <g stroke="#2b2522" strokeWidth="2.8" strokeLinecap="round" fill="#2b2522">
        {lines.map((p) => (
          <g key={p}>
            <line x1={p} y1={top + 8} x2={p} y2={top + (G1 - G0) - 8} />
            <line x1={G0 - 2} y1={top + p - G0} x2={G1 + 2} y2={top + p - G0} />
          </g>
        ))}
        {lines.flatMap((x) => lines.map((y) => <path key={`${x}-${y}`} d={star} transform={`translate(${x} ${top + y - G0})`} stroke="none" />))}
      </g>

      {/* Maker's mark */}
      <text x="220" y="402" textAnchor="middle" className="ttt__maker">{host}</text>
    </svg>
  );
}
