import type { CSSProperties, ReactNode, Ref } from "react";
import { grounds, type Ground } from "./grounds";

/**
 * The outer box every scene shares. It fills its parent, paints the project's
 * ground, hides the artwork from screen readers and gives them one sentence instead.
 * Colours are also exposed as CSS variables: --scene-bg, --scene-fg, --scene-soft, --scene-line.
 */
export default function SceneFrame({
  ground,
  label,
  children,
  controls,
  ref,
  className = "",
}: {
  ground: Ground;
  /** One short sentence describing the picture, for screen readers. */
  label: string;
  /** The decorative artwork. Rendered aria-hidden. */
  children: ReactNode;
  /** Real controls (buttons, live text). Rendered outside the aria-hidden layer. */
  controls?: ReactNode;
  ref?: Ref<HTMLDivElement>;
  className?: string;
}) {
  const g = grounds[ground];
  const style = {
    background: g.bg,
    color: g.fg,
    "--scene-bg": g.bg,
    "--scene-fg": g.fg,
    "--scene-soft": g.soft,
    "--scene-line": g.line,
  } as CSSProperties;

  return (
    <div ref={ref} className={`relative h-full w-full overflow-hidden ${className}`} style={style}>
      <p className="sr-only">{label}</p>
      <div aria-hidden className="absolute inset-0">
        {children}
      </div>
      {controls}
    </div>
  );
}
