import { useEffect, useState } from "react";
import { ADDRESS } from "./data";
import styles from "./scene.module.css";

/**
 * The address itself. Mount it with a new key to type it again.
 * Kept as its own component so typing re-renders one text node, not the scene.
 */
function Typed({ typing, paused, speed, caret }: { typing: boolean; paused: boolean; speed: number; caret: boolean }) {
  const [count, setCount] = useState(typing ? 0 : ADDRESS.length);

  useEffect(() => {
    if (!typing || paused || count >= ADDRESS.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), speed);
    return () => clearTimeout(t);
  }, [typing, paused, count, speed]);

  return (
    <text x={100} y={71} fontFamily="var(--font-mono), ui-monospace, monospace" fontSize={24} fill="currentColor">
      {ADDRESS.slice(0, count)}
      {caret ? <tspan className={`${styles.caret} ${paused ? styles.paused : ""}`}>_</tspan> : null}
    </text>
  );
}

export default function AddressBar({
  typing,
  typeKey,
  paused,
  speed,
  caret,
}: {
  typing: boolean;
  typeKey: number;
  paused: boolean;
  speed: number;
  caret: boolean;
}) {
  return (
    <>
      <rect x={50} y={36} width={700} height={52} fill="var(--scene-bg)" stroke="currentColor" strokeWidth={1.5} />
      <rect x={68} y={55} width={14} height={14} fill="none" stroke="var(--scene-soft)" strokeWidth={1.5} />
      <path d="M 706 62 H 730 M 722 54 L 730 62 L 722 70" fill="none" stroke="var(--scene-soft)" strokeWidth={1.5} />
      <Typed key={typing ? `type-${typeKey}` : "full"} typing={typing} paused={paused} speed={speed} caret={caret} />
    </>
  );
}
