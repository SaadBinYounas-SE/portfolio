"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import SceneFrame from "../_shared/SceneFrame";
import { useReducedMotion, useSceneView } from "../_shared/hooks";
import type { SceneProps } from "../_shared/types";
import { LABEL, REST, VIEW_BOX, isDrawn, phones, purchase, type Role } from "./data";
import { TravellingLamp } from "./Lamp";
import { Phone } from "./Phone";
import { AffiliateScreen, CustomerScreen, SellerScreen } from "./Screens";
import { useStage } from "./useStage";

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
  const stage = useStage(mode, step, entered, inView, reduced);
  const instant = reduced || mode === "thumb";

  return (
    <SceneFrame ground="ice" label={LABEL} ref={rootRef}>
      <svg
        viewBox={VIEW_BOX}
        preserveAspectRatio="xMidYMid meet"
        className="block h-full w-full"
        focusable="false"
      >
        {phones.map((p) => {
          const Screen = screens[p.role];
          const on = isDrawn(p.role, stage);
          return (
            <Phone key={p.role} x={p.x} label={p.label} on={on} instant={instant}>
              <Screen on={on} stage={stage} instant={instant} />
            </Phone>
          );
        })}

        {lampOrder.map((role) => (
          <TravellingLamp key={role} role={role} stage={stage} instant={instant} />
        ))}

        {!instant && (
          <motion.rect
            x={-2.5}
            y={-2.5}
            width={5}
            height={5}
            fill="currentColor"
            initial={false}
            animate={
              stage === REST
                ? {
                    x: [purchase.from.x, purchase.from.x, purchase.to.x, purchase.to.x],
                    y: [purchase.from.y, purchase.from.y, purchase.to.y, purchase.to.y],
                    opacity: [0, 1, 1, 0],
                  }
                : { x: purchase.from.x, y: purchase.from.y, opacity: 0 }
            }
            transition={
              stage === REST
                ? { duration: 0.85, delay: 0.3, times: [0, 0.15, 0.88, 1], ease: "easeInOut" }
                : { duration: 0 }
            }
          />
        )}
      </svg>
    </SceneFrame>
  );
}
