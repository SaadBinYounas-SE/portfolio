import { BOARD, brand, DAYS, GRID, POST_DAYS, POST_Y, posts } from "./data";
import Tile from "./Tiles";
import styles from "./scene.module.css";

/** Static layers. Scene.tsx fades and moves them; nothing here animates itself. */

const SANS = "var(--font-sans), system-ui, sans-serif";

/** What is left of the web page once its pieces are lifted out: the window, a menu, lines of text. */
export function PageSkeleton() {
  return (
    <g fill="none" stroke="var(--scene-soft)" strokeWidth={1.5}>
      <rect x={50} y={88} width={700} height={476} stroke="currentColor" />
      <path d="M 80 112 H 150 M 560 112 H 600 M 620 112 H 660 M 680 112 H 720" strokeWidth={3} />
      <path d="M 50 134 H 750" />
      <path d="M 352 322 H 700 M 352 346 H 620 M 352 370 H 660" strokeWidth={3} />
      <path d="M 370 428 H 700 M 370 452 H 640" strokeWidth={3} />
    </g>
  );
}

/** Before anything is read: the empty outline of a page waiting under the address bar. Monochrome. */
export function PageGhost({ top }: { top: number }) {
  const h = 564 - top;
  return (
    <g fill="none" stroke="var(--scene-soft)" opacity={0.45}>
      <rect x={50} y={top} width={700} height={h} strokeWidth={1.5} strokeDasharray="6 8" />
      <rect x={84} y={top + 40} width={250} height={h - 150} strokeWidth={1.5} strokeDasharray="6 8" />
      <path d={`M 370 ${top + 60} H 700 M 370 ${top + 92} H 620 M 370 ${top + 124} H 660`} strokeWidth={3} />
      <path d={`M 84 ${564 - 70} H 716 M 84 ${564 - 42} H 560`} strokeWidth={3} />
    </g>
  );
}

export function ApartLabels() {
  return (
    <g className={styles.label} fill="var(--scene-soft)">
      <text x={82} y={548}>
        IMAGERY
      </text>
      <text x={380} y={140}>
        TYPE
      </text>
      <text x={400} y={522}>
        COLOUR
      </text>
    </g>
  );
}

/** The cream block the letterforms sit on. Drawn under the pieces. */
export function BoardBack() {
  return <rect x={384} y={BOARD.y + 128} width={256} height={96} fill={brand.cream} />;
}

/** Drawn over the pieces. */
export function BoardFrame() {
  return (
    <>
      <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} fill="none" stroke="currentColor" strokeWidth={1.5} />
      <text className={styles.label} x={BOARD.x} y={BOARD.y - 18} fill="currentColor">
        MOODBOARD
      </text>
    </>
  );
}

export function WeekGrid() {
  const lines = [1, 2, 3, 4, 5, 6].map((i) => `M ${GRID.x + GRID.col * i} ${GRID.y} V ${GRID.y + GRID.h}`).join(" ");
  return (
    <>
      <rect x={GRID.x} y={GRID.y} width={GRID.col * 7} height={GRID.h} fill="none" stroke="var(--scene-line)" strokeWidth={1.5} />
      <path d={lines} fill="none" stroke="var(--scene-line)" strokeWidth={1.5} />
      <g className={styles.label} textAnchor="middle">
        {DAYS.map((d, i) => {
          const on = (POST_DAYS as readonly number[]).includes(i);
          return (
            <text
              key={d}
              x={GRID.x + GRID.col * i + GRID.col / 2}
              y={GRID.y - 14}
              fill={on ? "currentColor" : "var(--scene-soft)"}
              opacity={on ? 1 : 0.7}
            >
              {d}
            </text>
          );
        })}
      </g>
    </>
  );
}

/** Caption strokes on each post, and a play mark on the reel. Drawn over the pieces. */
export function PostDetails() {
  return (
    <>
      {posts.map((post) => (
        <g key={post.x} transform={`translate(${post.x} 0)`}>
          <path
            d={`M -30 ${POST_Y.caption - 18} H 30 M -30 ${POST_Y.caption} H 18 M -30 ${POST_Y.caption + 18} H -2`}
            fill="none"
            stroke={post.ink}
            strokeWidth={4}
          />
          {post.reel ? (
            <polygon
              points={`-9,${POST_Y.image - 13} 13,${POST_Y.image} -9,${POST_Y.image + 13}`}
              fill={brand.cream}
            />
          ) : null}
        </g>
      ))}
    </>
  );
}

/** The last word: one question about the post that is due. Approve and Edit are drawn, not real buttons. */
export function Prompt() {
  return (
    <>
      <rect x={GRID.x} y={GRID.y} width={GRID.col} height={GRID.h} fill="none" stroke="currentColor" strokeWidth={2.5} />
      <path d={`M ${GRID.x + GRID.col / 2} ${GRID.y + GRID.h} V 372`} fill="none" stroke="currentColor" strokeWidth={1.5} />
      <rect x={50} y={372} width={700} height={192} fill="var(--scene-bg)" stroke="currentColor" strokeWidth={1.5} />
      <text x={82} y={446} fontFamily={SANS} fontSize={50} fontWeight={500} letterSpacing={-1.5} fill="currentColor">
        Post this today?
      </text>
      <rect x={82} y={478} width={190} height={56} fill="currentColor" />
      <text x={177} y={515} textAnchor="middle" fontFamily={SANS} fontSize={24} fontWeight={500} fill="var(--scene-bg)">
        Approve
      </text>
      <rect x={288} y={478} width={130} height={56} fill="none" stroke="currentColor" strokeWidth={1.5} />
      <text x={353} y={515} textAnchor="middle" fontFamily={SANS} fontSize={24} fontWeight={500} fill="currentColor">
        Edit
      </text>
      <g transform="translate(654 468) scale(0.8)">
        <Tile art="teapot" />
      </g>
    </>
  );
}
