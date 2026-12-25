"use client";

import { motion } from "framer-motion";
import { palette } from "../_shared/grounds";
import { sales, stockUnits } from "./data";
import { Draw, Mark } from "./Draw";

type ScreenProps = { on: boolean; stage: number; instant: boolean };

/** Seller: the lamp is a line of stock, with a sales line underneath. */
export function SellerScreen({ on, stage, instant }: ScreenProps) {
  const sold = stage >= 4;
  const after = instant ? { duration: 0 } : sold ? { duration: 0.5, delay: 1.1, ease: "easeOut" as const } : { duration: 0.2 };
  const lastUnit = stockUnits[stockUnits.length - 1];

  return (
    <g>
      <Draw on={on} order={0} instant={instant}>
        <rect x={9} y={22} width={36} height={36} fill="none" stroke="var(--scene-line)" strokeWidth={1} />
        <rect x={51} y={27} width={40} height={4} fill="currentColor" />
        <rect x={51} y={35} width={26} height={3} fill={palette.mist} />
        {stockUnits.map((u, i) => (
          <rect
            key={i}
            x={u.x + 0.5}
            y={u.y + 0.5}
            width={4}
            height={4}
            fill={i === stockUnits.length - 1 ? "none" : palette.rock}
            stroke={palette.rock}
            strokeWidth={1}
          />
        ))}
        <motion.rect
          x={lastUnit.x + 0.5}
          y={lastUnit.y + 0.5}
          width={4}
          height={4}
          fill={palette.rock}
          initial={false}
          animate={{ opacity: sold ? 0 : 1 }}
          transition={after}
        />
      </Draw>

      <Draw on={on} order={1} instant={instant}>
        <line x1={9} y1={66} x2={91} y2={66} stroke="var(--scene-line)" strokeWidth={1} />
        <Mark x={9} y={82}>IN STOCK</Mark>
      </Draw>

      <Draw on={on} order={2} instant={instant}>
        <Mark x={9} y={108} fill={palette.rock}>
          SALES
        </Mark>
        <line x1={9} y1={178} x2={91} y2={178} stroke="var(--scene-line)" strokeWidth={1} />
        <path d={sales.base} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="miter" />
        <motion.path
          d={sales.rise}
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          initial={false}
          animate={{ pathLength: sold ? 1 : 0, opacity: sold ? 1 : 0 }}
          transition={after}
        />
        <motion.rect
          x={sales.from.x - 2.5}
          y={sales.from.y - 2.5}
          width={5}
          height={5}
          fill="currentColor"
          initial={false}
          animate={{
            x: sold ? sales.to.x - sales.from.x : 0,
            y: sold ? sales.to.y - sales.from.y : 0,
          }}
          transition={after}
        />
      </Draw>
    </g>
  );
}

/** Affiliate: the lamp is a card with a link, ready to share. */
export function AffiliateScreen({ on, instant }: ScreenProps) {
  return (
    <g>
      <Draw on={on} order={0} instant={instant}>
        <rect
          x={14}
          y={26}
          width={72}
          height={86}
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          strokeDasharray="3 3"
        />
      </Draw>
      <Draw on={on} order={1} instant={instant}>
        <rect x={14} y={122} width={72} height={12} fill="none" stroke="var(--scene-line)" strokeWidth={1} />
        <rect x={18} y={126} width={4} height={4} fill="currentColor" />
        <line x1={27} y1={128} x2={70} y2={128} stroke={palette.mist} strokeWidth={2} />
      </Draw>
      <Draw on={on} order={2} instant={instant}>
        <rect x={14} y={146} width={72} height={26} fill="currentColor" />
        <Mark x={50} y={163} fill={palette.snow} anchor="middle">
          SHARE
        </Mark>
      </Draw>
    </g>
  );
}

/** Customer: the lamp fills the screen, above a Buy button. */
export function CustomerScreen({ on, stage, instant }: ScreenProps) {
  const bought = stage >= 4;
  return (
    <g>
      <Draw on={on} order={0} instant={instant}>
        <rect x={1.5} y={16} width={97} height={104} fill="var(--scene-bg)" />
      </Draw>
      <Draw on={on} order={1} instant={instant}>
        <rect x={9} y={130} width={50} height={4} fill="currentColor" />
        <rect x={9} y={139} width={32} height={3} fill={palette.mist} />
      </Draw>
      <Draw on={on} order={2} instant={instant}>
        <motion.g
          initial={false}
          animate={{ scale: bought ? [1, 0.92, 1] : 1 }}
          transition={instant ? { duration: 0 } : { duration: 0.4, ease: "easeInOut" }}
        >
          <rect x={9} y={152} width={82} height={28} fill="currentColor" />
          <Mark x={50} y={170} fill={palette.snow} anchor="middle">
            BUY
          </Mark>
        </motion.g>
      </Draw>
    </g>
  );
}
