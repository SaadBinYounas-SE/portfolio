"use client";

import { motion } from "framer-motion";
import { palette } from "../_shared/grounds";
import { sales, stockUnits } from "./data";
import { Draw, Mark } from "./Draw";

type ScreenProps = {
  on: boolean;
  stage: number;
  /** Extra phone height in the tall layout. */
  extra: number;
  instant: boolean;
  /** Show the purchase on the customer's own screen. */
  showBought?: boolean;
};

/** Seller: the lamp is a line of stock, with a sales line underneath. */
export function SellerScreen({ on, stage, extra, instant }: ScreenProps) {
  const sold = stage >= 4;
  const after = instant
    ? { duration: 0 }
    : sold
      ? { duration: 0.5, delay: 1.2, ease: "easeOut" as const }
      : { duration: 0.2 };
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
        <g transform={`translate(0 ${extra * 0.25})`}>
          <line x1={9} y1={66} x2={91} y2={66} stroke="var(--scene-line)" strokeWidth={1} />
          <Mark x={9} y={83}>IN STOCK</Mark>
        </g>
      </Draw>

      <Draw on={on} order={2} instant={instant}>
        <g transform={`translate(0 ${extra})`}>
          <Mark x={9} y={106} fill={palette.rock}>
            SALES
          </Mark>
          <line x1={9} y1={178} x2={91} y2={178} stroke="var(--scene-line)" strokeWidth={1} />
          <path d={sales.base} fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="miter" />
          <motion.g initial={false} animate={{ opacity: sold ? 1 : 0 }} transition={after}>
            <line
              x1={sales.to.x}
              y1={sales.to.y}
              x2={sales.to.x}
              y2={178}
              stroke="currentColor"
              strokeWidth={1}
              strokeDasharray="2 3"
            />
            <rect
              x={sales.to.x - 7}
              y={sales.to.y - 7}
              width={14}
              height={14}
              fill="none"
              stroke="currentColor"
              strokeWidth={1}
            />
          </motion.g>
          <motion.path
            d={sales.rise}
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            initial={false}
            animate={{ pathLength: sold ? 1 : 0, opacity: sold ? 1 : 0 }}
            transition={after}
          />
          <motion.rect
            x={sales.from.x - 3}
            y={sales.from.y - 3}
            width={6}
            height={6}
            fill="currentColor"
            initial={false}
            animate={{
              x: sold ? sales.to.x - sales.from.x : 0,
              y: sold ? sales.to.y - sales.from.y : 0,
            }}
            transition={after}
          />
        </g>
      </Draw>
    </g>
  );
}

/** Affiliate: the lamp is a card with a link, ready to share. */
export function AffiliateScreen({ on, extra, instant }: ScreenProps) {
  return (
    <g>
      <Draw on={on} order={0} instant={instant}>
        <rect
          x={14}
          y={26}
          width={72}
          height={86 + extra}
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          strokeDasharray="3 3"
        />
      </Draw>
      <Draw on={on} order={1} instant={instant}>
        <g transform={`translate(0 ${extra})`}>
          <rect x={14} y={122} width={72} height={12} fill="none" stroke="var(--scene-line)" strokeWidth={1} />
          <rect x={18} y={126} width={4} height={4} fill="currentColor" />
          <line x1={27} y1={128} x2={70} y2={128} stroke={palette.mist} strokeWidth={2} />
        </g>
      </Draw>
      <Draw on={on} order={2} instant={instant}>
        <g transform={`translate(0 ${extra})`}>
          <rect x={14} y={146} width={72} height={26} fill="currentColor" />
          <Mark x={50} y={163} fill={palette.snow} anchor="middle">
            SHARE
          </Mark>
        </g>
      </Draw>
    </g>
  );
}

/** Customer: the lamp fills the screen, above a Buy button. */
export function CustomerScreen({ on, stage, extra, instant, showBought = false }: ScreenProps) {
  const pressed = stage >= 4;
  const bought = pressed && showBought;
  const swap = instant ? { duration: 0 } : { duration: 0.3, delay: bought ? 0.25 : 0 };
  return (
    <g>
      <Draw on={on} order={0} instant={instant}>
        <rect x={1.5} y={16} width={97} height={104 + extra} fill="var(--scene-bg)" />
      </Draw>
      <Draw on={on} order={1} instant={instant}>
        <g transform={`translate(0 ${extra})`}>
          <rect x={9} y={130} width={50} height={4} fill="currentColor" />
          <rect x={9} y={139} width={32} height={3} fill={palette.mist} />
        </g>
      </Draw>
      <Draw on={on} order={2} instant={instant}>
        <g transform={`translate(0 ${extra})`}>
          <motion.g
            initial={false}
            animate={{ scale: pressed ? [1, 0.92, 1] : 1 }}
            transition={instant ? { duration: 0 } : { duration: 0.4, ease: "easeInOut" }}
          >
            <rect x={9.75} y={152.75} width={80.5} height={26.5} fill="none" stroke="currentColor" strokeWidth={1.5} />
            <motion.g initial={false} animate={{ opacity: bought ? 1 : 0 }} transition={swap}>
              <path d="M17 166 L21 170 L28 161" fill="none" stroke="currentColor" strokeWidth={1.5} />
              <Mark x={34} y={170}>BOUGHT</Mark>
            </motion.g>
            <motion.g initial={false} animate={{ opacity: bought ? 0 : 1 }} transition={swap}>
              <rect x={9} y={152} width={82} height={28} fill="currentColor" />
              <Mark x={50} y={170} fill={palette.snow} anchor="middle">
                BUY
              </Mark>
            </motion.g>
          </motion.g>
        </g>
      </Draw>
    </g>
  );
}
