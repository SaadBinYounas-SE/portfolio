import { motion } from "framer-motion";
import { brand, pieces, SERIF, type Phase, type Piece } from "./data";
import Tile from "./Tiles";

const EASE = [0.65, 0, 0.35, 1] as const;

function Art({ piece }: { piece: Piece }) {
  if (piece.kind === "tile") return <Tile art={piece.art} />;
  if (piece.kind === "swatch") {
    return (
      <rect
        x={-50}
        y={-50}
        width={100}
        height={100}
        fill={brand[piece.colour]}
        stroke={piece.colour === "cream" ? "var(--scene-line)" : "none"}
        strokeWidth={1.5}
      />
    );
  }
  return (
    <>
      {/* Keeps the group's box centred on 0,0 so it turns and scales about its middle. */}
      <rect x={-60} y={-60} width={120} height={120} fill="none" />
      <text x={0} y={35} textAnchor="middle" fontFamily={SERIF} fontSize={100} fill={brand.green}>
        {piece.char}
      </text>
    </>
  );
}

/** The brand's raw material. The same eleven pieces are the page, the scatter, the moodboard and the posts. */
export default function Pieces({ phase, still }: { phase: Phase; still: boolean }) {
  const quick = phase === "address";
  return (
    <>
      {pieces.map((piece, i) => {
        const pose = piece.poses[phase];
        return (
          <motion.g
            key={piece.id}
            initial={false}
            animate={{ x: pose.x, y: pose.y, scale: pose.s, rotate: pose.r, opacity: pose.o }}
            transition={
              still
                ? { duration: 0 }
                : { duration: quick ? 0.4 : 0.95, ease: EASE, delay: quick ? 0 : i * 0.025 }
            }
          >
            <Art piece={piece} />
          </motion.g>
        );
      })}
    </>
  );
}
