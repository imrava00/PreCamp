import type { DiagramId } from '../types';
import { M, MATH_FONT, MATH_ITALIC_FONT, regularPolygonPoints } from './diagramPrimitives';

export function ExtraDiagramsDEF({ id }: { id: DiagramId }) {
  return (
    <>
      {/* ==================== PAPER D EXTRA (10) ==================== */}

      {id === 'paperD_right_alt_8_15' && (
        <svg viewBox="0 0 290 184" className="h-auto w-full max-w-[290px]" role="img" aria-label="Right triangle ABC with angle B equal to 90 degrees, AB equal to 8 cm, BC equal to 15 cm, and altitude BD to hypotenuse AC">
          {/* Exact 8-15-17 scaled x12: B(60,152), A(60,56), C(240,152), D(99.9,77.3) */}
          <polygon points="60,56 60,152 240,152" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Right angle at B */}
          <polyline points="60,138 74,138 74,152" fill="none" stroke="#0F172A" strokeWidth="1.5" />
          {/* Altitude BD */}
          <line x1="60" y1="152" x2="99.9" y2="77.3" stroke="#1D4ED8" strokeWidth="2.2" />
          {/* Right angle at D */}
          <polyline points="94.6,87.2 104.5,92.5 109.8,82.6" fill="none" stroke="#1D4ED8" strokeWidth="1.4" />
          <circle cx="99.9" cy="77.3" r="3" fill="#1D4ED8" />
          {/* Labels */}
          <text x="54" y="47" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="46" y="160" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="247" y="159" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="109" y="68" fontSize="13" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="36" y="108" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>8 cm</text>
          <text x="150" y="170" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>15 cm</text>
          <text x="90" y="122" fontSize="12.5" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_FONT}>?</text>
        </svg>
      )}

      {id === 'paperD_coord_quad' && (
        <svg viewBox="0 0 264 202" className="h-auto w-full max-w-[265px]" role="img" aria-label="Convex quadrilateral with vertices A(1,2), B(6,1), C(8,7), and D(3,6) on a coordinate grid">
          {/* Grid x=0..9, y=0..8, cell=20, origin (44, 172) */}
          {Array.from({ length: 10 }, (_, x) => (
            <line key={`gx-${x}`} x1={44 + x * 20} y1="12" x2={44 + x * 20} y2="172" stroke="#E2E8F0" strokeWidth="1" />
          ))}
          {Array.from({ length: 9 }, (_, y) => (
            <line key={`gy-${y}`} x1="44" y1={172 - y * 20} x2="224" y2={172 - y * 20} stroke="#E2E8F0" strokeWidth="1" />
          ))}
          {/* Axes */}
          <line x1="44" y1="172" x2="232" y2="172" stroke="#0F172A" strokeWidth="1.6" />
          <line x1="44" y1="172" x2="44" y2="8" stroke="#0F172A" strokeWidth="1.6" />
          {/* Quad A(64,132) B(164,152) C(204,32) D(104,52) */}
          <polygon points="64,132 164,152 204,32 104,52" fill="#DBEAFE" fillOpacity="0.8" stroke="#1D4ED8" strokeWidth="2" strokeLinejoin="round" />
          {[[64, 132], [164, 152], [204, 32], [104, 52]].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#1D4ED8" />
          ))}
          <text x="58" y="122" textAnchor="end" fontSize="11" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}><M>A</M>(1, 2)</text>
          <text x="171" y="166" fontSize="11" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}><M>B</M>(6, 1)</text>
          <text x="208" y="27" fontSize="11" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}><M>C</M>(8, 7)</text>
          <text x="98" y="44" textAnchor="end" fontSize="11" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}><M>D</M>(3, 6)</text>
          <text x="236" y="176" fontSize="11.5" fill="#64748B" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">x</text>
          <text x="36" y="14" fontSize="11.5" fill="#64748B" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">y</text>
        </svg>
      )}

      {id === 'paperD_box_ant_4_5_7' && (
        <svg viewBox="0 0 280 192" className="h-auto w-full max-w-[280px]" role="img" aria-label="Rectangular box of dimensions 4 cm by 5 cm by 7 cm with shortest ant surface path between opposite corners">
          {/* Hidden back edges */}
          <line x1="52" y1="154" x2="100" y2="122" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="100" y1="122" x2="226" y2="122" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="100" y1="122" x2="100" y2="34" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Visible box faces */}
          <polygon points="52,154 178,154 178,66 52,66" fill="#EFF6FF" fillOpacity="0.65" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="178,154 226,122 226,34 178,66" fill="#DBEAFE" fillOpacity="0.65" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="52,66 178,66 226,34 100,34" fill="#F8FAFC" fillOpacity="0.85" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Sample surface path across front and top face */}
          <polyline points="52,154 150,66 226,34" fill="none" stroke="#1D4ED8" strokeWidth="2.2" strokeDasharray="5 3" />
          {/* Start & End corners */}
          <circle cx="52" cy="154" r="4.8" fill="#1D4ED8" />
          <circle cx="226" cy="34" r="4.8" fill="#DC2626" />
          <text x="41" y="169" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>Start</text>
          <text x="242" y="28" textAnchor="middle" fontSize="11" fontWeight="600" fill="#DC2626" fontFamily={MATH_FONT}>Goal</text>
          {/* Dimensions */}
          <text x="115" y="173" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>7 cm</text>
          <text x="216" y="148" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>4 cm</text>
          <text x="247" y="84" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>5 cm</text>
        </svg>
      )}

      {id === 'paperD_right_incircle_7_24' && (
        <svg viewBox="0 0 286 178" className="h-auto w-full max-w-[290px]" role="img" aria-label="Right triangle ABC with legs AC equal to 7 cm and BC equal to 24 cm and its inscribed circle">
          {/* Exact 7-24-25 scaled x8: C(48,144), A(48,88), B(240,144), incircle center (72,120), r=24 */}
          <polygon points="48,88 48,144 240,144" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <polyline points="48,132 60,132 60,144" fill="none" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="72" cy="120" r="24" fill="#DBEAFE" fillOpacity="0.8" stroke="#1D4ED8" strokeWidth="1.8" />
          <circle cx="72" cy="120" r="2.6" fill="#1D4ED8" />
          <line x1="72" y1="120" x2="72" y2="144" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="80" y="135" fontSize="12" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">r</text>
          {/* Vertices & lengths */}
          <text x="44" y="79" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="249" y="151" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="35" y="152" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="26" y="120" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>7 cm</text>
          <text x="148" y="165" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>24 cm</text>
        </svg>
      )}

      {id === 'paperD_trap_9_15' && (
        <svg viewBox="0 0 280 184" className="h-auto w-full max-w-[280px]" role="img" aria-label="Trapezoid ABCD with parallel bases AB equal to 9 cm and CD equal to 15 cm, diagonals meeting at P, and shaded triangle ABP equal to 27 square cm">
          {/* A(95,34), B(185,34), C(215,146), D(65,146), P(140,76) */}
          <polygon points="95,34 185,34 215,146 65,146" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="95,34 185,34 140,76" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.6" />
          <line x1="95" y1="34" x2="215" y2="146" stroke="#0F172A" strokeWidth="1.7" />
          <line x1="185" y1="34" x2="65" y2="146" stroke="#0F172A" strokeWidth="1.7" />
          <circle cx="140" cy="76" r="3" fill="#1D4ED8" />
          <text x="140" y="59" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A" fontFamily={MATH_FONT}>27 cm²</text>
          <text x="140" y="24" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>9 cm</text>
          <text x="140" y="167" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>15 cm</text>
          <text x="82" y="34" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="192" y="34" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="222" y="153" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="51" y="153" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="140" y="95" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">P</text>
        </svg>
      )}

      {id === 'paperD_chords_6_8_4' && (
        <svg viewBox="0 0 270 188" className="h-auto w-full max-w-[260px]" role="img" aria-label="Circle with intersecting chords AB and CD meeting at P with AP equal to 6 cm, PB equal to 8 cm, CP equal to 4 cm">
          {/* Circle O(135,94), R=72; A(63.4,86), B(206.6,86), C(93.7,35), D(167.1,158.5), P(124,86) */}
          <circle cx="135" cy="94" r="72" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          <line x1="63.4" y1="86" x2="206.6" y2="86" stroke="#0F172A" strokeWidth="1.9" />
          <line x1="93.7" y1="35" x2="167.1" y2="158.5" stroke="#1D4ED8" strokeWidth="1.9" />
          <circle cx="124" cy="86" r="3.4" fill="#1D4ED8" />
          {/* Vertices */}
          <text x="51" y="90" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="213" y="90" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="84" y="29" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="171" y="173" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="131" y="79" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">P</text>
          {/* Lengths */}
          <text x="92" y="101" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>6 cm</text>
          <text x="166" y="79" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>8 cm</text>
          <text x="95" y="65" textAnchor="middle" fontSize="12" fill="#1D4ED8" fontFamily={MATH_FONT}>4 cm</text>
          <text x="155" y="126" fontSize="13.5" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_FONT}>?</text>
        </svg>
      )}

      {id === 'paperD_parallel_6_4' && (
        <svg viewBox="0 0 280 184" className="h-auto w-full max-w-[275px]" role="img" aria-label="Triangle ABC with DE parallel to BC, AD equal to 6 cm, DB equal to 4 cm, and shaded trapezoid DBCE">
          {/* A(140,22), B(56,154), C(224,154), D(89.6,101.2), E(190.4,101.2) */}
          <polygon points="140,22 56,154 224,154" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="89.6,101.2 190.4,101.2 224,154 56,154" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
          {/* Parallel arrows */}
          <polyline points="136,97 143,101.2 136,105.4" fill="none" stroke="#1D4ED8" strokeWidth="1.5" />
          <polyline points="136,150 143,154 136,158" fill="none" stroke="#0F172A" strokeWidth="1.5" />
          <text x="140" y="79" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>18 cm²</text>
          <text x="140" y="134" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_FONT}>?</text>
          {/* Labels */}
          <text x="140" y="15" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="42" y="160" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="231" y="160" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="76" y="103" fontSize="12.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="197" y="103" fontSize="12.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="98" y="61" textAnchor="end" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>6 cm</text>
          <text x="64" y="131" textAnchor="end" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>4 cm</text>
        </svg>
      )}

      {id === 'paperD_hex_circle_8' && (
        <svg viewBox="0 0 250 184" className="h-auto w-full max-w-[245px]" role="img" aria-label="Regular hexagon inscribed in a circle of radius 8 cm">
          <circle cx="125" cy="92" r="70" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          <polygon points={regularPolygonPoints(125, 92, 70, 6, 0)} fill="#DBEAFE" fillOpacity="0.8" stroke="#1D4ED8" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="125" cy="92" r="3" fill="#0F172A" />
          <line x1="125" y1="92" x2="195" y2="92" stroke="#0F172A" strokeWidth="1.7" strokeDasharray="4 3" />
          <text x="160" y="85" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>8 cm</text>
          <text x="116" y="96" textAnchor="end" fontSize="12" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">O</text>
        </svg>
      )}

      {id === 'paperD_dyck_4x4' && (
        <svg viewBox="0 0 260 198" className="h-auto w-full max-w-[260px]" role="img" aria-label="4 by 4 coordinate grid with diagonal line y equal to x showing valid lattice paths staying on or below the diagonal">
          {/* Origin (66, 156), cell=32, end (194, 28) */}
          <polygon points="66,156 194,156 194,28" fill="#EFF6FF" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <line x1={66 + i * 32} y1="28" x2={66 + i * 32} y2="156" stroke="#CBD5E1" strokeWidth="1.4" />
              <line x1="66" y1={156 - i * 32} x2="194" y2={156 - i * 32} stroke="#CBD5E1" strokeWidth="1.4" />
            </g>
          ))}
          <rect x="66" y="28" width="128" height="128" fill="none" stroke="#0F172A" strokeWidth="1.6" />
          {/* Diagonal y = x */}
          <line x1="66" y1="156" x2="194" y2="28" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="5 3" />
          {/* Sample valid path */}
          <polyline points="66,156 130,156 130,124 162,124 162,60 194,60 194,28" fill="none" stroke="#1D4ED8" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="66" cy="156" r="4.5" fill="#0F172A" />
          <circle cx="194" cy="28" r="4.5" fill="#0F172A" />
          <text x="50" y="172" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>(0, 0)</text>
          <text x="210" y="21" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>(4, 4)</text>
          <text x="114" y="82" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#DC2626" fontFamily={MATH_FONT}><M>y</M> = <M>x</M></text>
          <text x="130" y="190" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Stay on or below <M>y</M> = <M>x</M></text>
        </svg>
      )}

      {id === 'paperD_cycle_c4' && (
        <svg viewBox="0 0 260 170" className="h-auto w-full max-w-[250px]" role="img" aria-label="4 vertex cycle graph A-B-C-D-A">
          <rect x="75" y="34" width="110" height="84" fill="#EFF6FF" fillOpacity="0.45" stroke="#0F172A" strokeWidth="2" />
          {[
            { x: 75, y: 34, label: 'A', dx: -16, dy: 4 },
            { x: 185, y: 34, label: 'B', dx: 16, dy: 4 },
            { x: 185, y: 118, label: 'C', dx: 16, dy: 5 },
            { x: 75, y: 118, label: 'D', dx: -16, dy: 5 },
          ].map((v) => (
            <g key={v.label}>
              <circle cx={v.x} cy={v.y} r="7.5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
              <text x={v.x + v.dx} y={v.y + v.dy} textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">
                {v.label}
              </text>
            </g>
          ))}
          <text x="130" y="152" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
            4 available colors (adjacent vertices differ)
          </text>
        </svg>
      )}

      {/* ==================== PAPER E EXTRA (7) ==================== */}

      {id === 'paperE_diam_tangent_28' && (
        <svg viewBox="0 0 276 184" className="h-auto w-full max-w-[280px]" role="img" aria-label="Circle with center O, diameter AB extended to P, point C on circle with angle CAB equal to 28 degrees, and tangent CP">
          {/* O(106,96), R=62; A(44,96), B(168,96), C(140.7,44.6), P(216.9,96) */}
          <circle cx="106" cy="96" r="62" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          {/* Diameter AB extended to P */}
          <line x1="44" y1="96" x2="216.9" y2="96" stroke="#0F172A" strokeWidth="1.9" />
          {/* Chord AC */}
          <line x1="44" y1="96" x2="140.7" y2="44.6" stroke="#0F172A" strokeWidth="1.8" />
          {/* Dashed radius OC */}
          <line x1="106" y1="96" x2="140.7" y2="44.6" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Tangent CP */}
          <line x1="140.7" y1="44.6" x2="216.9" y2="96" stroke="#1D4ED8" strokeWidth="2.1" />
          {/* Right angle at C between OC and CP */}
          <polyline points="135.2,52.8 143.4,58.3 148.9,50.1" fill="none" stroke="#1D4ED8" strokeWidth="1.3" />
          {/* Angle CAB = 28 deg */}
          <path d="M 70 96 A 26 26 0 0 0 67.0 83.8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.4" />
          <text x="82" y="90" fontSize="11" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>28°</text>
          {/* Angle CPB = ? */}
          <path d="M 195.4 81.5 A 26 26 0 0 0 190.9 96" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.4" />
          <text x="183" y="91" textAnchor="end" fontSize="12" fontWeight="700" fill="#B45309" fontFamily={MATH_FONT}>?</text>
          {/* Points */}
          <circle cx="106" cy="96" r="3" fill="#0F172A" />
          <circle cx="140.7" cy="44.6" r="3.2" fill="#1D4ED8" />
          <circle cx="216.9" cy="96" r="3.2" fill="#1D4ED8" />
          {/* Labels */}
          <text x="32" y="100" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="104" y="112" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">O</text>
          <text x="169" y="112" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="144" y="36" fontSize="13" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="224" y="100" fontSize="13" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">P</text>
        </svg>
      )}

      {id === 'paperE_trap_incircle_6' && (
        <svg viewBox="0 0 280 184" className="h-auto w-full max-w-[275px]" role="img" aria-label="Isosceles trapezium of perimeter 52 cm enclosing an inscribed circle of radius 6 cm">
          {/* Exact tangent trapezium for O(140,86), r=52: A(102,34), B(178,34), C(211.2,138), D(68.8,138) */}
          <polygon points="102,34 178,34 211.2,138 68.8,138" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="140" cy="86" r="52" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.9" />
          <circle cx="140" cy="86" r="3" fill="#1D4ED8" />
          <line x1="140" y1="86" x2="140" y2="34" stroke="#1D4ED8" strokeWidth="1.8" />
          {/* Equal ticks on legs */}
          <line x1="80" y1="84" x2="90" y2="88" stroke="#0F172A" strokeWidth="1.6" />
          <line x1="200" y1="84" x2="190" y2="88" stroke="#0F172A" strokeWidth="1.6" />
          <text x="150" y="64" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>6 cm</text>
          <text x="140" y="164" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>
            Isosceles trapezium, perimeter = 52 cm
          </text>
        </svg>
      )}

      {id === 'paperE_square_fold_16' && (
        <svg viewBox="0 0 264 190" className="h-auto w-full max-w-[255px]" role="img" aria-label="16 cm square ABCD folded so corner A lands on midpoint M of BC, forming shaded right triangle EBM">
          {/* Square A(68,26), B(68,154), C(196,154), D(196,26), M(132,154), E(68,106), F(196,42) */}
          {/* Original upper corner dashed */}
          <polyline points="68,106 68,26 196,26 196,42" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Unfolded remaining base */}
          <polygon points="68,106 68,154 196,154 196,42" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Shaded triangle EBM */}
          <polygon points="68,106 68,154 132,154" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.8" />
          {/* Fold crease EF */}
          <line x1="68" y1="106" x2="196" y2="42" stroke="#1D4ED8" strokeWidth="1.8" strokeDasharray="5 3" />
          {/* Folded edge EM (from AE) */}
          <line x1="68" y1="106" x2="132" y2="154" stroke="#1D4ED8" strokeWidth="2" />
          {/* Right angle at B */}
          <polyline points="68,142 80,142 80,154" fill="none" stroke="#0F172A" strokeWidth="1.4" />
          <circle cx="132" cy="154" r="3.2" fill="#1D4ED8" />
          <circle cx="68" cy="106" r="3.2" fill="#1D4ED8" />
          {/* Labels */}
          <text x="56" y="27" fontSize="12.5" fill="#64748B" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="54" y="160" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="203" y="160" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="203" y="29" fontSize="12.5" fill="#64748B" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="54" y="110" fontSize="13" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="132" y="170" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">M</text>
          <text x="220" y="96" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>16 cm</text>
          <text x="90" y="142" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A" fontFamily={MATH_FONT}>?</text>
        </svg>
      )}

      {id === 'paperE_circles_10_17_21' && (
        <svg viewBox="0 0 286 190" className="h-auto w-full max-w-[290px]" role="img" aria-label="Two intersecting circles of radii 10 cm and 17 cm with center distance 21 cm and common chord AB">
          {/* Exact scale x4: O1(84,96) r=40, O2(168,96) r=68, A(108,64), B(108,128) */}
          <circle cx="84" cy="96" r="40" fill="#EFF6FF" fillOpacity="0.45" stroke="#0F172A" strokeWidth="1.9" />
          <circle cx="168" cy="96" r="68" fill="#DBEAFE" fillOpacity="0.35" stroke="#0F172A" strokeWidth="1.9" />
          {/* Center line O1O2 */}
          <line x1="84" y1="96" x2="168" y2="96" stroke="#64748B" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Radii to A */}
          <line x1="84" y1="96" x2="108" y2="64" stroke="#0F172A" strokeWidth="1.5" />
          <line x1="168" y1="96" x2="108" y2="64" stroke="#0F172A" strokeWidth="1.5" />
          {/* Common chord AB */}
          <line x1="108" y1="64" x2="108" y2="128" stroke="#1D4ED8" strokeWidth="2.4" />
          <circle cx="84" cy="96" r="3" fill="#0F172A" />
          <circle cx="168" cy="96" r="3" fill="#0F172A" />
          <circle cx="108" cy="64" r="3.2" fill="#1D4ED8" />
          <circle cx="108" cy="128" r="3.2" fill="#1D4ED8" />
          {/* Labels */}
          <text x="108" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="108" y="143" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="72" y="109" fontSize="11.5" fill="#0F172A" fontFamily={MATH_FONT}><M>O</M>₁</text>
          <text x="172" y="109" fontSize="11.5" fill="#0F172A" fontFamily={MATH_FONT}><M>O</M>₂</text>
          <text x="86" y="76" textAnchor="end" fontSize="11" fill="#0F172A" fontFamily={MATH_FONT}>10</text>
          <text x="148" y="75" fontSize="11" fill="#0F172A" fontFamily={MATH_FONT}>17</text>
          <text x="140" y="110" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>21 cm</text>
        </svg>
      )}

      {id === 'paperE_tri_de_2_3' && (
        <svg viewBox="0 0 280 184" className="h-auto w-full max-w-[275px]" role="img" aria-label="Triangle ABC with DE parallel to BC, AD to DB ratio 2 to 3, and trapezium DBCE area 63 square cm">
          {/* A(140,22), B(52,154), C(228,154), D(104.8,74.8), E(175.2,74.8) */}
          <polygon points="140,22 52,154 228,154" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="104.8,74.8 175.2,74.8 228,154 52,154" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
          <text x="140" y="61" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_FONT}>?</text>
          <text x="140" y="122" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#1E3A8A" fontFamily={MATH_FONT}>63 cm²</text>
          <text x="140" y="15" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="39" y="160" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="234" y="160" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="90" y="77" fontSize="12.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="182" y="77" fontSize="12.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="115" y="48" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>2</text>
          <text x="72" y="119" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>3</text>
          <text x="140" y="176" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>
            <M>DE</M> ∥ <M>BC</M>, <M>AD</M> : <M>DB</M> = 2 : 3
          </text>
        </svg>
      )}

      {id === 'paperE_tangent_secant_12_10' && (
        <svg viewBox="0 0 270 174" className="h-auto w-full max-w-[275px]" role="img" aria-label="Circle with external point P, tangent PT equal to 12 cm, and secant PAB with chord AB equal to 10 cm">
          {/* O(168,92), R=54, P(44,114), T(136.7,48.0), A(118.7,114), B(217.3,114) */}
          <circle cx="168" cy="92" r="54" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          <line x1="44" y1="114" x2="136.7" y2="48" stroke="#1D4ED8" strokeWidth="2.1" />
          <line x1="44" y1="114" x2="217.3" y2="114" stroke="#0F172A" strokeWidth="1.9" />
          <circle cx="44" cy="114" r="3.4" fill="#1D4ED8" />
          <circle cx="136.7" cy="48" r="3.4" fill="#1D4ED8" />
          <circle cx="118.7" cy="114" r="3.2" fill="#0F172A" />
          <circle cx="217.3" cy="114" r="3.2" fill="#0F172A" />
          <text x="32" y="119" fontSize="13" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">P</text>
          <text x="136" y="37" textAnchor="middle" fontSize="13" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">T</text>
          <text x="116" y="130" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="225" y="122" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="80" y="72" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>12 cm</text>
          <text x="168" y="130" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>10 cm</text>
        </svg>
      )}

      {id === 'paperE_quad_120_90' && (
        <svg viewBox="0 0 280 184" className="h-auto w-full max-w-[280px]" role="img" aria-label="Convex quadrilateral ABCD with AB equal to 3 cm, BC equal to 5 cm, CD equal to 24 cm, angle ABC equal to 120 degrees, and angle ACD equal to 90 degrees">
          {/* A(76,56), B(76,111), C(124,140), D(231.7,78.5) — exact 90 deg at C, ~121 deg at B */}
          <polygon points="76,56 76,111 124,140 231.7,78.5" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Dashed diagonal AC */}
          <line x1="76" y1="56" x2="124" y2="140" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Highlight target AD */}
          <line x1="76" y1="56" x2="231.7" y2="78.5" stroke="#1D4ED8" strokeWidth="2.2" />
          {/* Right angle at C between CA and CD */}
          <polyline points="118.5,130.4 128.1,124.9 133.6,134.5" fill="none" stroke="#0F172A" strokeWidth="1.4" />
          {/* 120 deg arc at B */}
          <path d="M 76 93 A 18 18 0 0 1 91.4 120.3" fill="#DBEAFE" fillOpacity="0.7" stroke="#1D4ED8" strokeWidth="1.4" />
          <text x="95" y="110" fontSize="10.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>120°</text>
          {/* Labels */}
          <text x="64" y="53" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="61" y="118" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="124" y="158" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="239" y="81" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="61" y="87" textAnchor="end" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>3</text>
          <text x="91" y="139" textAnchor="end" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>5</text>
          <text x="190" y="122" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>24</text>
          <text x="155" y="59" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_FONT}>?</text>
          <text x="140" y="176" textAnchor="middle" fontSize="10.5" fill="#64748B" fontFamily={MATH_FONT}>Lengths in cm (not to scale)</text>
        </svg>
      )}

      {/* ==================== PAPER F EXTRA (12) ==================== */}

      {id === 'paperF_rect_pyramid_12_16_26' && (
        <svg viewBox="0 0 280 192" className="h-auto w-full max-w-[275px]" role="img" aria-label="Right rectangular pyramid V-ABCD with 12 cm by 16 cm base and lateral edges 26 cm">
          {/* Base A(56,154), B(176,154), C(224,114), D(104,114), O(140,134), V(140,22) */}
          <polygon points="56,154 176,154 224,114 104,114" fill="#EFF6FF" fillOpacity="0.65" stroke="none" />
          {/* Hidden edges */}
          <line x1="104" y1="114" x2="224" y2="114" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="56" y1="154" x2="104" y2="114" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="140" y1="22" x2="104" y2="114" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="56" y1="154" x2="224" y2="114" stroke="#CBD5E1" strokeWidth="1.3" strokeDasharray="3 3" />
          {/* Visible edges */}
          <line x1="56" y1="154" x2="176" y2="154" stroke="#0F172A" strokeWidth="2" />
          <line x1="176" y1="154" x2="224" y2="114" stroke="#0F172A" strokeWidth="2" />
          <line x1="140" y1="22" x2="56" y2="154" stroke="#0F172A" strokeWidth="2" />
          <line x1="140" y1="22" x2="176" y2="154" stroke="#0F172A" strokeWidth="2" />
          <line x1="140" y1="22" x2="224" y2="114" stroke="#0F172A" strokeWidth="2" />
          {/* Height VO */}
          <line x1="140" y1="22" x2="140" y2="134" stroke="#1D4ED8" strokeWidth="2.1" strokeDasharray="5 3" />
          <polyline points="140,124 150,124 150,134" fill="none" stroke="#1D4ED8" strokeWidth="1.4" />
          <circle cx="140" cy="134" r="3" fill="#1D4ED8" />
          {/* Labels */}
          <text x="140" y="15" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">V</text>
          <text x="44" y="160" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="180" y="166" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="232" y="118" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="91" y="114" fontSize="12.5" fill="#64748B" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="149" y="144" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">O</text>
          <text x="116" y="172" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>12 cm</text>
          <text x="215" y="147" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>16 cm</text>
          <text x="196" y="69" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>26 cm</text>
          <text x="131" y="88" textAnchor="end" fontSize="12.5" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">h</text>
        </svg>
      )}

      {id === 'paperF_tri_pyramid_13_14_15' && (
        <svg viewBox="0 0 280 194" className="h-auto w-full max-w-[275px]" role="img" aria-label="Triangular pyramid V-ABC with base sides 13, 14, 15 cm and equal lateral edges 97/8 cm">
          {/* Base A(54,142), B(152,162), C(226,118), O(140,138), V(140,22) */}
          <polygon points="54,142 152,162 226,118" fill="#EFF6FF" fillOpacity="0.65" stroke="none" />
          <line x1="54" y1="142" x2="226" y2="118" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="54" y1="142" x2="152" y2="162" stroke="#0F172A" strokeWidth="2" />
          <line x1="152" y1="162" x2="226" y2="118" stroke="#0F172A" strokeWidth="2" />
          <line x1="140" y1="22" x2="54" y2="142" stroke="#0F172A" strokeWidth="2" />
          <line x1="140" y1="22" x2="152" y2="162" stroke="#0F172A" strokeWidth="2" />
          <line x1="140" y1="22" x2="226" y2="118" stroke="#0F172A" strokeWidth="2" />
          {/* Height VO */}
          <line x1="140" y1="22" x2="140" y2="138" stroke="#1D4ED8" strokeWidth="2.1" strokeDasharray="5 3" />
          <circle cx="140" cy="138" r="3" fill="#1D4ED8" />
          {/* Labels */}
          <text x="140" y="15" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">V</text>
          <text x="41" y="147" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="152" y="177" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="233" y="122" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="131" y="88" textAnchor="end" fontSize="12.5" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">h</text>
          <text x="95" y="164" textAnchor="middle" fontSize="11.5" fill="#0F172A" fontFamily={MATH_FONT}>13</text>
          <text x="197" y="150" textAnchor="middle" fontSize="11.5" fill="#0F172A" fontFamily={MATH_FONT}>14</text>
          <text x="174" y="121" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>15</text>
          <text x="140" y="190" textAnchor="middle" fontSize="10.5" fill="#64748B" fontFamily={MATH_FONT}>
            <M>VA</M> = <M>VB</M> = <M>VC</M> = 97/8 cm
          </text>
        </svg>
      )}

      {id === 'paperF_cyclic_65' && (
        <svg viewBox="0 0 264 188" className="h-auto w-full max-w-[260px]" role="img" aria-label="Cyclic quadrilateral ABCD inscribed in a circle with diameter AC equal to 65 cm, AB equal to 16 cm, and AD equal to 25 cm">
          {/* Exact scale: O(132,94), R=70; A(62,94), C(202,94), B(70.5,60.6), D(82.7,143.7) */}
          <circle cx="132" cy="94" r="70" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.9" />
          <polygon points="62,94 70.5,60.6 202,94 82.7,143.7" fill="#EFF6FF" fillOpacity="0.6" stroke="#0F172A" strokeWidth="1.9" strokeLinejoin="round" />
          {/* Diameter AC */}
          <line x1="62" y1="94" x2="202" y2="94" stroke="#0F172A" strokeWidth="1.6" strokeDasharray="4 3" />
          {/* Target diagonal BD */}
          <line x1="70.5" y1="60.6" x2="82.7" y2="143.7" stroke="#1D4ED8" strokeWidth="2.3" />
          <circle cx="132" cy="94" r="2.8" fill="#0F172A" />
          {/* Labels */}
          <text x="48" y="98" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="62" y="51" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="209" y="98" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="74" y="160" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="148" y="108" textAnchor="middle" fontSize="11.5" fill="#0F172A" fontFamily={MATH_FONT}>65 cm</text>
          <text x="53" y="74" textAnchor="end" fontSize="11" fill="#0F172A" fontFamily={MATH_FONT}>16</text>
          <text x="62" y="128" textAnchor="end" fontSize="11" fill="#0F172A" fontFamily={MATH_FONT}>25</text>
          <text x="91" y="114" fontSize="13" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_FONT}>?</text>
        </svg>
      )}

      {id === 'paperF_perp_chords_9_39_13' && (
        <svg viewBox="0 0 264 188" className="h-auto w-full max-w-[255px]" role="img" aria-label="Circle with perpendicular chords AB and CD meeting at P with PA equal to 9, PB equal to 39, and PC equal to 13 cm">
          {/* Exact scale x2.8: O(134,94), R=70; A(66.8,74.4), B(201.2,74.4), C(92,38), D(92,150), P(92,74.4) */}
          <circle cx="134" cy="94" r="70" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          <line x1="66.8" y1="74.4" x2="201.2" y2="74.4" stroke="#0F172A" strokeWidth="1.9" />
          <line x1="92" y1="38" x2="92" y2="150" stroke="#1D4ED8" strokeWidth="1.9" />
          <polyline points="92,63.4 103,63.4 103,74.4" fill="none" stroke="#1D4ED8" strokeWidth="1.4" />
          <circle cx="92" cy="74.4" r="3.2" fill="#1D4ED8" />
          {/* Vertices */}
          <text x="54" y="78" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="208" y="78" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="89" y="29" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="89" y="166" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="103" y="88" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">P</text>
          {/* Lengths */}
          <text x="79" y="68" textAnchor="middle" fontSize="11" fill="#0F172A" fontFamily={MATH_FONT}>9</text>
          <text x="148" y="68" textAnchor="middle" fontSize="11.5" fill="#0F172A" fontFamily={MATH_FONT}>39</text>
          <text x="84" y="57" textAnchor="end" fontSize="11" fill="#1D4ED8" fontFamily={MATH_FONT}>13</text>
        </svg>
      )}

      {id === 'paperF_three_tangent_circles' && (
        <svg viewBox="0 0 290 184" className="h-auto w-full max-w-[295px]" role="img" aria-label="Two externally tangent circles of radii 36 cm and 144 cm resting on line l with a smaller tangent circle between them">
          {/* Exact tangency: baseline y=156, Large(188,84,R=72), Medium(116,138,r=18), Small(140,148,x=8) */}
          <line x1="24" y1="156" x2="274" y2="156" stroke="#0F172A" strokeWidth="2" />
          <circle cx="188" cy="84" r="72" fill="#EFF6FF" stroke="#0F172A" strokeWidth="1.9" />
          <circle cx="116" cy="138" r="18" fill="#EFF6FF" stroke="#0F172A" strokeWidth="1.9" />
          <circle cx="140" cy="148" r="8" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1.8" />
          {/* Radii */}
          <circle cx="188" cy="84" r="2.6" fill="#0F172A" />
          <line x1="188" y1="84" x2="260" y2="84" stroke="#0F172A" strokeWidth="1.4" strokeDasharray="4 3" />
          <text x="224" y="77" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>144 cm</text>
          <circle cx="116" cy="138" r="2.2" fill="#0F172A" />
          <line x1="116" y1="138" x2="98" y2="138" stroke="#0F172A" strokeWidth="1.4" />
          <text x="72" y="141" textAnchor="middle" fontSize="11.5" fill="#0F172A" fontFamily={MATH_FONT}>36 cm</text>
          {/* Callout for small circle */}
          <line x1="140" y1="140" x2="108" y2="96" stroke="#1D4ED8" strokeWidth="1.3" />
          <text x="98" y="90" textAnchor="end" fontSize="12" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_FONT}><M>r</M> = ?</text>
          <text x="40" y="172" fontSize="12.5" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">ℓ</text>
        </svg>
      )}

      {id === 'paperF_bisector_14_21_25' && (
        <svg viewBox="0 0 286 184" className="h-auto w-full max-w-[285px]" role="img" aria-label="Triangle ABC with AB equal to 14 cm, AC equal to 21 cm, BC equal to 25 cm, and internal angle bisector AD">
          {/* Exact scale x8: B(43,152), C(243,152), A(103.8,57.9), D(123,152) */}
          <polygon points="103.8,57.9 43,152 243,152" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <line x1="103.8" y1="57.9" x2="123" y2="152" stroke="#1D4ED8" strokeWidth="2.2" />
          {/* Equal angle arcs at A */}
          <path d="M 90.8 78.1 A 24 24 0 0 0 108.6 81.4" fill="none" stroke="#1D4ED8" strokeWidth="1.5" />
          <path d="M 109.6 86.3 A 29 29 0 0 0 127.8 74.2" fill="none" stroke="#1D4ED8" strokeWidth="1.5" />
          {/* Labels */}
          <text x="103" y="47" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="30" y="158" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="249" y="158" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="123" y="169" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="60" y="102" textAnchor="end" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>14 cm</text>
          <text x="184" y="100" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>21 cm</text>
          <text x="180" y="170" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>25 cm</text>
          <text x="122" y="114" fontSize="13" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_FONT}>?</text>
        </svg>
      )}

      {id === 'paperF_orthocenter_13_24' && (
        <svg viewBox="0 0 270 192" className="h-auto w-full max-w-[265px]" role="img" aria-label="Acute triangle ABC inscribed in a circle of radius 13 cm with BC equal to 24 cm, circumcenter O, and orthocenter H">
          {/* Exact scale x5.5: O(136,96), R=71.5; B(70,123.5), C(202,123.5), A(109.2,29.7), H(109.2,84.7) */}
          <circle cx="136" cy="96" r="71.5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.6" />
          <polygon points="109.2,29.7 70,123.5 202,123.5" fill="#EFF6FF" fillOpacity="0.65" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Altitude from A through H to BC */}
          <line x1="109.2" y1="84.7" x2="109.2" y2="123.5" stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="4 3" />
          {/* Highlight AH */}
          <line x1="109.2" y1="29.7" x2="109.2" y2="84.7" stroke="#1D4ED8" strokeWidth="2.5" />
          {/* Radius OC */}
          <line x1="136" y1="96" x2="202" y2="123.5" stroke="#0F172A" strokeWidth="1.4" strokeDasharray="4 3" />
          <circle cx="136" cy="96" r="3.2" fill="#0F172A" />
          <circle cx="109.2" cy="84.7" r="3.4" fill="#1D4ED8" />
          {/* Labels */}
          <text x="109" y="21" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="56" y="132" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="208" y="132" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="145" y="95" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">O</text>
          <text x="99" y="88" textAnchor="end" fontSize="12.5" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">H</text>
          <text x="101" y="61" textAnchor="end" fontSize="12.5" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_FONT}>?</text>
          <text x="174" y="106" fontSize="11" fill="#0F172A" fontFamily={MATH_FONT}>13</text>
          <text x="136" y="140" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>24 cm</text>
        </svg>
      )}

      {id === 'paperF_mass_points_90' && (
        <svg viewBox="0 0 280 186" className="h-auto w-full max-w-[275px]" role="img" aria-label="Triangle ABC of area 90 square cm with D on BC in ratio 2 to 3, E on AC in ratio 1 to 2, and shaded quadrilateral CDPE">
          {/* A(122,22), B(48,152), C(238,152), D(124,152), E(160.7,65.3), P(123.1,94.2) */}
          <polygon points="122,22 48,152 238,152" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Shaded quad CDPE */}
          <polygon points="238,152 124,152 123.1,94.2 160.7,65.3" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.6" />
          <line x1="122" y1="22" x2="124" y2="152" stroke="#0F172A" strokeWidth="1.7" />
          <line x1="48" y1="152" x2="160.7" y2="65.3" stroke="#0F172A" strokeWidth="1.7" />
          <circle cx="123.1" cy="94.2" r="3.2" fill="#1D4ED8" />
          <text x="170" y="124" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E3A8A" fontFamily={MATH_FONT}>?</text>
          {/* Labels */}
          <text x="122" y="15" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="35" y="158" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="245" y="158" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="124" y="167" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="170" y="65" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="112" y="92" fontSize="12" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">P</text>
          <text x="86" y="167" textAnchor="middle" fontSize="11" fill="#1D4ED8" fontFamily={MATH_FONT}>2</text>
          <text x="181" y="167" textAnchor="middle" fontSize="11" fill="#1D4ED8" fontFamily={MATH_FONT}>3</text>
          <text x="150" y="42" fontSize="11" fill="#1D4ED8" fontFamily={MATH_FONT}>1</text>
          <text x="210" y="106" fontSize="11" fill="#1D4ED8" fontFamily={MATH_FONT}>2</text>
          <text x="140" y="182" textAnchor="middle" fontSize="10.5" fill="#64748B" fontFamily={MATH_FONT}>[<M>ABC</M>] = 90 cm²</text>
        </svg>
      )}

      {id === 'paperF_iso_oi_40_48' && (
        <svg viewBox="0 0 272 196" className="h-auto w-full max-w-[265px]" role="img" aria-label="Isosceles triangle ABC with sides 40, 40, and 48 cm showing circumcenter O and incenter I">
          {/* Exact scale x3.0: A(136,24), B(64,120), C(208,120), O(136,99) R=75, I(136,84) r=36 */}
          <circle cx="136" cy="99" r="75" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
          <polygon points="136,24 64,120 208,120" fill="#EFF6FF" fillOpacity="0.55" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="136" cy="84" r="36" fill="#DBEAFE" fillOpacity="0.45" stroke="#1D4ED8" strokeWidth="1.6" />
          {/* Highlight segment OI */}
          <line x1="136" y1="84" x2="136" y2="99" stroke="#DC2626" strokeWidth="2.8" />
          <circle cx="136" cy="84" r="3.2" fill="#1D4ED8" />
          <circle cx="136" cy="99" r="3.2" fill="#0F172A" />
          {/* Labels */}
          <text x="136" y="17" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="51" y="128" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="214" y="128" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="145" y="84" fontSize="12" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">I</text>
          <text x="145" y="106" fontSize="12" fontWeight="700" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">O</text>
          <text x="88" y="68" textAnchor="end" fontSize="11.5" fill="#0F172A" fontFamily={MATH_FONT}>40</text>
          <text x="184" y="68" fontSize="11.5" fill="#0F172A" fontFamily={MATH_FONT}>40</text>
          <text x="136" y="137" textAnchor="middle" fontSize="11.5" fill="#0F172A" fontFamily={MATH_FONT}>48 cm</text>
          <text x="136" y="190" textAnchor="middle" fontSize="10.5" fill="#64748B" fontFamily={MATH_FONT}>Find distance <M>OI</M></text>
        </svg>
      )}

      {id === 'paperF_k24_graph' && (
        <svg viewBox="0 0 270 184" className="h-auto w-full max-w-[265px]" role="img" aria-label="Complete bipartite graph K2,4 with 2 vertices on the left and 4 vertices on the right">
          {[58, 122].map((ly) =>
            [28, 68, 108, 148].map((ry) => (
              <line key={`${ly}-${ry}`} x1="74" y1={ly} x2="196" y2={ry} stroke="#64748B" strokeWidth="1.5" />
            ))
          )}
          {[58, 122].map((ly, i) => (
            <circle key={`l-${i}`} cx="74" cy={ly} r="6.5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
          ))}
          {[28, 68, 108, 148].map((ry, i) => (
            <circle key={`r-${i}`} cx="196" cy={ry} r="6.5" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          ))}
          <text x="74" y="172" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>2 left</text>
          <text x="196" y="172" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>4 right</text>
          <text x="135" y="172" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}><M>K</M>₂,₄</text>
        </svg>
      )}

      {id === 'paperF_octahedron_paths' && (
        <svg viewBox="0 0 260 198" className="h-auto w-full max-w-[250px]" role="img" aria-label="Octahedron graph with North pole N, South pole S, and equatorial cycle A-B-C-D-A">
          {/* N(130,22), S(130,174), A(58,108), B(152,118), C(202,88), D(108,78) */}
          {/* Hidden back edges */}
          <line x1="130" y1="22" x2="108" y2="78" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="130" y1="174" x2="108" y2="78" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="58" y1="108" x2="108" y2="78" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1="202" y1="88" x2="108" y2="78" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* Visible front faces & edges */}
          <polygon points="130,22 58,108 152,118" fill="#EFF6FF" fillOpacity="0.5" stroke="#0F172A" strokeWidth="1.9" strokeLinejoin="round" />
          <polygon points="130,22 152,118 202,88" fill="#DBEAFE" fillOpacity="0.4" stroke="#0F172A" strokeWidth="1.9" strokeLinejoin="round" />
          <line x1="130" y1="174" x2="58" y2="108" stroke="#0F172A" strokeWidth="1.9" />
          <line x1="130" y1="174" x2="152" y2="118" stroke="#0F172A" strokeWidth="1.9" />
          <line x1="130" y1="174" x2="202" y2="88" stroke="#0F172A" strokeWidth="1.9" />
          {/* Vertices */}
          <circle cx="130" cy="22" r="5" fill="#1D4ED8" />
          <circle cx="130" cy="174" r="5" fill="#DC2626" />
          <circle cx="58" cy="108" r="3.4" fill="#0F172A" />
          <circle cx="152" cy="118" r="3.4" fill="#0F172A" />
          <circle cx="202" cy="88" r="3.4" fill="#0F172A" />
          <circle cx="108" cy="78" r="3" fill="#64748B" />
          {/* Labels */}
          <text x="130" y="13" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">N</text>
          <text x="130" y="193" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#DC2626" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">S</text>
          <text x="44" y="113" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="155" y="133" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="210" y="92" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="95" y="75" fontSize="12" fill="#64748B" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
        </svg>
      )}

      {id === 'paperF_tetrahedron_walk' && (
        <svg viewBox="0 0 260 184" className="h-auto w-full max-w-[250px]" role="img" aria-label="Regular tetrahedron ABCD highlighting starting vertex A">
          {/* A(130,24), B(52,144), C(208,144), D(148,104) */}
          <polygon points="130,24 52,144 208,144" fill="#EFF6FF" fillOpacity="0.5" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <line x1="130" y1="24" x2="148" y2="104" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 3" />
          <line x1="52" y1="144" x2="148" y2="104" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 3" />
          <line x1="208" y1="144" x2="148" y2="104" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx="130" cy="24" r="5.2" fill="#1D4ED8" />
          <circle cx="52" cy="144" r="3.6" fill="#0F172A" />
          <circle cx="208" cy="144" r="3.6" fill="#0F172A" />
          <circle cx="148" cy="104" r="3.2" fill="#64748B" />
          <text x="130" y="15" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="38" y="150" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="215" y="150" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="157" y="102" fontSize="12.5" fill="#64748B" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="130" y="174" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>
            Random walk starting at <M>A</M> (4 steps)
          </text>
        </svg>
      )}
    </>
  );
}
