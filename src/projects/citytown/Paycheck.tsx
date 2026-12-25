"use client";

import { motion, type Variants } from "framer-motion";
import { palette } from "../_shared/grounds";
import { usd, type City } from "./data";
import { FALL, PAPER, headline, layoutPieces, type Piece } from "./geometry";

export type PaperState = "whole" | "torn";

const EASE = [0.3, 0, 0.2, 1] as const;

/** Tax (the bottom strip) tears first, then rent, then everyday costs. */
function stripVariants(position: number, still: boolean): Variants {
  const rest = FALL[position];
  return {
    whole: { x: 0, y: 0, rotate: 0, opacity: 1, transition: { duration: still ? 0 : 0.45, ease: EASE } },
    torn: {
      ...rest,
      opacity: 0.72,
      transition: { duration: still ? 0 : 0.7, delay: still ? 0 : 0.25 + (3 - position) * 0.35, ease: EASE },
    },
  };
}

function textVariants(showWhen: PaperState, still: boolean): Variants {
  const on = (delay: number) => ({ opacity: 1, transition: { duration: still ? 0 : 0.3, delay: still ? 0 : delay } });
  const off = (delay: number) => ({ opacity: 0, transition: { duration: still ? 0 : 0.2, delay: still ? 0 : delay } });
  return showWhen === "whole" ? { whole: on(0.15), torn: off(1.3) } : { whole: off(0), torn: on(1.5) };
}

function Strip({ piece, position, state, play, still }: { piece: Piece; position: number; state: PaperState; play: boolean; still: boolean }) {
  const mid = piece.h / 2 + 9;
  return (
    <g transform={`translate(${PAPER.x} ${PAPER.y + piece.y})`}>
      <motion.g variants={stripVariants(position, still)} initial={play ? "whole" : false} animate={state}>
        <path d={piece.path} fill={palette.snow} />
        <path d={piece.seam} fill="none" stroke={palette.ink} strokeWidth={1.25} strokeDasharray="3 5" opacity={0.45} />
        <text x={22} y={mid} fontFamily="var(--font-mono)" fontSize={24} fill={palette.ink} style={{ textTransform: "uppercase" }}>
          {piece.label}
        </text>
        <text x={PAPER.w - 22} y={mid} textAnchor="end" fontFamily="var(--font-mono)" fontSize={24} fill={palette.ink}>
          {`-${usd(piece.amount)}`}
        </text>
      </motion.g>
    </g>
  );
}

function Headline({ label, amount, keptHeight }: { label: string; amount: number; keptHeight: number }) {
  const t = headline(keptHeight);
  return (
    <>
      <text x={24} y={t.labelY} fontFamily="var(--font-sans)" fontSize={26} fontWeight={500} fill={palette.ink}>
        {label}
      </text>
      <text
        x={22}
        y={t.numberY}
        fontFamily="var(--font-sans)"
        fontSize={t.size}
        fontWeight={500}
        fill={palette.ink}
        style={{ letterSpacing: "-0.035em" }}
      >
        {usd(amount)}
      </text>
    </>
  );
}

/**
 * One printed paycheck. "whole" shows the salary on untorn paper; "torn" drops the
 * three strips and leaves the headline on what is kept.
 */
export default function Paycheck({ city, state, play, still }: { city: City; state: PaperState; play: boolean; still: boolean }) {
  const [kept, ...strips] = layoutPieces(city);
  const initial = play ? "whole" : false;

  return (
    <g>
      <text x={PAPER.x} y={46} fontFamily="var(--font-sans)" fontSize={28} fontWeight={500} fill="currentColor">
        {city.name}
      </text>
      <text x={PAPER.x + PAPER.w} y={46} textAnchor="end" fontFamily="var(--font-sans)" fontSize={28} fill="currentColor" opacity={0.72}>
        {`Salary ${usd(city.salary)}`}
      </text>

      {strips
        .map((piece, i) => <Strip key={piece.key} piece={piece} position={i + 1} state={state} play={play} still={still} />)
        .reverse()}

      <g transform={`translate(${PAPER.x} ${PAPER.y})`}>
        <path d={kept.path} fill={palette.snow} />
        <rect width={PAPER.w} height={4} fill={palette.ink} />
        <motion.g variants={textVariants("whole", still)} initial={initial} animate={state}>
          <Headline label="Salary" amount={city.salary} keptHeight={kept.h} />
        </motion.g>
        <motion.g variants={textVariants("torn", still)} initial={initial} animate={state}>
          <Headline label="You keep" amount={city.kept} keptHeight={kept.h} />
        </motion.g>
      </g>
    </g>
  );
}
