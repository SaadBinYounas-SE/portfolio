"use client";

import { motion } from "framer-motion";
import { BASE_Y, MESSAGES, SEND, type MessageKind } from "./data";
import { transitionFor, type Cue } from "./plan";

const GLYPH = { w: 34, h: 26 } as const;

/** Four small hand-drawn marks, one per follow-up. Each sits in a 34 x 26 box. */
function Glyph({ kind }: { kind: MessageKind }) {
  const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.5 } as const;
  switch (kind) {
    case "ticket":
      return (
        <g>
          <rect width={GLYPH.w} height={GLYPH.h} {...stroke} />
          <line x1={24} x2={24} y1={0} y2={GLYPH.h} {...stroke} strokeDasharray="3 3" />
        </g>
      );
    case "email":
      return (
        <g>
          <rect width={GLYPH.w} height={GLYPH.h} {...stroke} />
          <path d={`M0 0L${GLYPH.w / 2} 14L${GLYPH.w} 0`} {...stroke} strokeLinejoin="miter" />
        </g>
      );
    case "text":
      return <path d={`M0 0H${GLYPH.w}V20H13L5 ${GLYPH.h}V20H0Z`} {...stroke} />;
    default:
      return (
        <g fill="currentColor">
          <rect x={0} y={8} width={9} height={9} />
          <rect x={12.5} y={8} width={9} height={9} />
          <rect x={25} y={8} width={9} height={9} />
        </g>
      );
  }
}

/** The follow-ups leaving the booked slot, one after another. */
export default function Messages({ cues }: { cues: Cue[] }) {
  const first = cues[0];
  const top = MESSAGES[0].y;
  const bottom = MESSAGES[MESSAGES.length - 1].y;
  return (
    <g>
      <motion.path
        d={`M${SEND.from} ${BASE_Y}H${SEND.spine}M${SEND.spine} ${top}V${bottom}`}
        fill="none"
        stroke="var(--scene-soft)"
        strokeWidth={1.25}
        initial={false}
        animate={{ opacity: first.on ? 1 : 0 }}
        transition={transitionFor(first)}
      />
      {MESSAGES.map((m, i) => {
        const cue = cues[i];
        return (
          <g key={m.kind}>
            <motion.line
              x1={SEND.lane}
              x2={2400}
              y1={m.y}
              y2={m.y}
              stroke="var(--scene-line)"
              strokeWidth={1.25}
              initial={false}
              animate={{ opacity: cue.on ? 1 : 0 }}
              transition={transitionFor(cue, 0.4)}
            />
            <motion.g
              initial={false}
              animate={{ opacity: cue.on ? cue.level : 0, x: cue.on ? 0 : -44 }}
              transition={transitionFor(cue)}
            >
              <line x1={SEND.spine} x2={SEND.glyph - 6} y1={m.y} y2={m.y} stroke="var(--scene-soft)" strokeWidth={1.25} />
              <g transform={`translate(${SEND.glyph} ${m.y - GLYPH.h / 2})`}>
                <Glyph kind={m.kind} />
              </g>
              <text
                x={SEND.label}
                y={m.y}
                dominantBaseline="central"
                fill="currentColor"
                fontFamily="var(--font-sans)"
                fontSize={22}
                fontWeight={500}
              >
                {m.label}
              </text>
            </motion.g>
          </g>
        );
      })}
    </g>
  );
}
