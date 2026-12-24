// The flag of the United States, to the official 10:19 proportions.
const W = 247;
const H = 130;
const STRIPE = H / 13;
const CANTON_W = 98.8;
const CANTON_H = STRIPE * 7;

function star(cx: number, cy: number, r: number): string {
  return Array.from({ length: 10 }, (_, i) => {
    const radius = i % 2 === 0 ? r : r * 0.382;
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    return `${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`;
  }).join(" ");
}

const STARS = Array.from({ length: 9 }, (_, row) =>
  Array.from({ length: row % 2 === 0 ? 6 : 5 }, (_, col) =>
    star((CANTON_W / 12) * (col * 2 + (row % 2 === 0 ? 1 : 2)), (CANTON_H / 10) * (row + 1), 4)
  )
).flat();

export default function UsaFlag({ className = "", label }: { className?: string; label?: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <rect width={W} height={H} fill="#fff" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} y={i * 2 * STRIPE} width={W} height={STRIPE} fill="#b22234" />
      ))}
      <rect width={CANTON_W} height={CANTON_H} fill="#3c3b6e" />
      {STARS.map((points) => (
        <polygon key={points} points={points} fill="#fff" />
      ))}
    </svg>
  );
}
