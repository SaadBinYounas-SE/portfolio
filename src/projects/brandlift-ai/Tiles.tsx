import { brand, type TileArt } from "./data";

/** Image tiles, drawn as simple shapes in a 160 box centred on 0,0. Nothing leaves the box. */

function Teapot() {
  return (
    <>
      <rect x={-80} y={-80} width={160} height={160} fill={brand.cream} />
      <path d="M -42 4 C -78 0 -78 44 -40 38" fill="none" stroke={brand.green} strokeWidth={9} />
      <polygon points="36,-2 66,-28 74,-20 44,22" fill={brand.green} />
      <ellipse cx={0} cy={18} rx={46} ry={38} fill={brand.green} />
      <rect x={-24} y={-30} width={48} height={9} fill={brand.ochre} />
      <rect x={-7} y={-44} width={14} height={14} fill={brand.ochre} />
      <rect x={-36} y={56} width={72} height={6} fill={brand.bark} />
    </>
  );
}

const LEAVES = [0, 1, 2, 3, 4, 5].map((i) => {
  const t = i / 5;
  return { cx: -34 + 68 * t, cy: 51 - 102 * t, len: 27 - 3.4 * i };
});

function Fern() {
  return (
    <>
      <rect x={-80} y={-80} width={160} height={160} fill={brand.green} />
      <line x1={-42} y1={63} x2={40} y2={-60} stroke={brand.cream} strokeWidth={3} />
      {LEAVES.map((l, i) => (
        <g key={i} transform={`translate(${l.cx} ${l.cy})`} fill={brand.sage}>
          <ellipse cx={l.len / 2 + 2} cy={0} rx={l.len / 2} ry={5.5} transform="rotate(-126)" />
          <ellipse cx={l.len / 2 + 2} cy={0} rx={l.len / 2} ry={5.5} transform="rotate(14)" />
        </g>
      ))}
    </>
  );
}

function Cup() {
  return (
    <>
      <rect x={-80} y={-80} width={160} height={160} fill={brand.ochre} />
      <path d="M 34 2 C 66 2 66 32 30 32" fill="none" stroke={brand.cream} strokeWidth={8} />
      <polygon points="-40,-8 40,-8 29,44 -29,44" fill={brand.cream} />
      <rect x={-54} y={48} width={108} height={7} fill={brand.green} />
      {[-16, 0, 16].map((x) => (
        <line key={x} x1={x} y1={-24} x2={x} y2={-56} stroke={brand.green} strokeWidth={4} />
      ))}
    </>
  );
}

export default function Tile({ art }: { art: TileArt }) {
  if (art === "teapot") return <Teapot />;
  if (art === "fern") return <Fern />;
  return <Cup />;
}
