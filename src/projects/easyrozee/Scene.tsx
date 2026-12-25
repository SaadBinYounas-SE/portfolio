"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import SceneFrame from "../_shared/SceneFrame";
import { useReducedMotion, useSceneView } from "../_shared/hooks";
import type { SceneProps } from "../_shared/types";
import { LABEL, PHONE, REST, WAITING_SCALE, isDrawn, layoutFor, phones, type Role } from "./data";
import { TravellingLamp } from "./Lamp";
import { Phone } from "./Phone";
import { AffiliateScreen, CustomerScreen, SellerScreen } from "./Screens";
import { Trace } from "./Trace";
import { useStage } from "./useStage";
import { useTall } from "./useTall";

const screens = {
  seller: SellerScreen,
  affiliate: AffiliateScreen,
  customer: CustomerScreen,
};

// Drawn back to front, so the seller's copy sits on top while the lamps share a slot.
const lampOrder: Role[] = ["customer", "affiliate", "seller"];

/** One lamp, three phones: stock for the seller, a share for the affiliate, a purchase for the customer. */
export default function Scene({ mode, step = 0 }: SceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { inView, entered } = useSceneView(rootRef);
  const tall = useTall(rootRef);
  const stage = useStage(mode, step, entered, inView, reduced);
  const instant = reduced || mode === "thumb";
  const layout = layoutFor(tall);
  // The home card and the thumb rest on "Buy"; the case study shows the purchase itself.
  const showBought = mode === "chapter" || mode === "hero";

  return (
    <SceneFrame ground="ice" label={LABEL} ref={rootRef}>
      <svg
        viewBox={layout.viewBox}
        preserveAspectRatio="xMidYMid meet"
        className="block h-full w-full"
        focusable="false"
      >
        {/* While the lamp waits, the empty phones stand smaller beneath it. */}
        <motion.g
          initial={false}
          animate={{ scale: stage === 0 ? WAITING_SCALE : 1 }}
          transition={instant ? { duration: 0 } : { duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
          style={{ originX: 0.5, originY: 1 }}
        >
          {/* Fixes the group's box, so it scales from the bottom centre of the picture. */}
          <rect x={16} y={PHONE.top} width={368} height={layout.bottom - PHONE.top} fill="none" />
          {phones.map((p) => {
            const Screen = screens[p.role];
            const on = isDrawn(p.role, stage);
            return (
              <Phone key={p.role} x={p.x} height={layout.phoneH} label={p.label} on={on} instant={instant}>
                <Screen on={on} stage={stage} extra={layout.extra} instant={instant} showBought={showBought} />
              </Phone>
            );
          })}
        </motion.g>

        <Trace on={stage >= REST} instant={instant} />

        {lampOrder.map((role) => (
          <TravellingLamp key={role} role={role} stage={stage} extra={layout.extra} instant={instant} />
        ))}
      </svg>
    </SceneFrame>
  );
}
