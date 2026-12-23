import type { ReactNode } from 'react';

export const MATH_FONT = "'KaTeX_Main', 'Times New Roman', Georgia, serif";
export const MATH_ITALIC_FONT = "'KaTeX_Math', 'Times New Roman', Georgia, serif";

/** Italic LaTeX math variable/symbol span inside SVG text (keeps SI units & digits upright). */
export function M({ children }: { children: ReactNode }) {
  return (
    <tspan fontFamily={MATH_ITALIC_FONT} fontStyle="italic">
      {children}
    </tspan>
  );
}

/**
 * Exact painter's-algorithm isometric voxel cube renderer.
 * Coordinates: x in [0..n-1] (front-right), y in [0..n-1] (front-left), z in [0..n-1] (up).
 */
export function IsoVoxelCube({
  size,
  isPresent,
  label,
  caption,
  palette = 'blue',
}: {
  size: number;
  isPresent: (x: number, y: number, z: number) => boolean;
  label: string;
  caption?: string;
  palette?: 'blue' | 'red';
}) {
  const s = size >= 4 ? 20 : 26;
  const dx = s * 0.866;
  const dy = s * 0.5;
  const ox = 140;
  const oy = 102;

  const project = (x: number, y: number, z: number): [number, number] => [
    ox + (x - y) * dx,
    oy + (x + y) * dy - z * s,
  ];

  const voxels: { x: number; y: number; z: number }[] = [];
  for (let z = 0; z < size; z++) {
    for (let x = 0; x < size; x++) {
      for (let y = 0; y < size; y++) {
        if (isPresent(x, y, z)) {
          voxels.push({ x, y, z });
        }
      }
    }
  }

  // Painter's order: back to front, bottom to top
  voxels.sort((a, b) => a.x + a.y + a.z - (b.x + b.y + b.z) || a.z - b.z);

  const pts = (coords: [number, number][]) =>
    coords.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(' ');

  const colors =
    palette === 'red'
      ? { top: '#FEF2F2', left: '#FECACA', right: '#FCA5A5', stroke: '#991B1B' }
      : { top: '#F8FAFC', left: '#DBEAFE', right: '#93C5FD', stroke: '#1E3A8A' };

  return (
    <svg
      viewBox="0 0 280 212"
      className="h-auto w-full max-w-[290px]"
      role="img"
      aria-label={label}
    >
      {voxels.map(({ x, y, z }) => {
        const top = pts([
          project(x, y, z + 1),
          project(x + 1, y, z + 1),
          project(x + 1, y + 1, z + 1),
          project(x, y + 1, z + 1),
        ]);
        const leftFace = pts([
          project(x, y + 1, z + 1),
          project(x + 1, y + 1, z + 1),
          project(x + 1, y + 1, z),
          project(x, y + 1, z),
        ]);
        const rightFace = pts([
          project(x + 1, y, z + 1),
          project(x + 1, y + 1, z + 1),
          project(x + 1, y + 1, z),
          project(x + 1, y, z),
        ]);

        return (
          <g key={`${x}-${y}-${z}`}>
            <polygon points={top} fill={colors.top} stroke={colors.stroke} strokeWidth="1" strokeLinejoin="round" />
            <polygon points={leftFace} fill={colors.left} stroke={colors.stroke} strokeWidth="1" strokeLinejoin="round" />
            <polygon points={rightFace} fill={colors.right} stroke={colors.stroke} strokeWidth="1" strokeLinejoin="round" />
          </g>
        );
      })}
      <text x="140" y="202" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
        {caption ?? `${size} × ${size} × ${size} solid with removed unit cubes`}
      </text>
    </svg>
  );
}

/** Exact regular n-gon points centered at (cx, cy) with radius r */
export function regularPolygonPoints(cx: number, cy: number, r: number, sides: number, offsetDeg = -90): string {
  return Array.from({ length: sides }, (_, i) => {
    const rad = ((offsetDeg + (360 / sides) * i) * Math.PI) / 180;
    return `${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`;
  }).join(' ');
}
