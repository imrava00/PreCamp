import type { DiagramId } from '../types';
import { IsoVoxelCube, M, MATH_FONT, MATH_ITALIC_FONT } from './diagramPrimitives';

export function ExtraDiagramsABC({ id }: { id: DiagramId }) {
  return (
    <>
      {/* ==================== PAPER A EXTRA (10) ==================== */}

      {id === 'paperA_four_squares_row' && (
        <svg viewBox="0 0 280 128" className="h-auto w-full max-w-[300px]" role="img" aria-label="Four identical squares placed edge to edge in a row forming a rectangle of perimeter 40 cm">
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={44 + i * 48}
              y={34}
              width="48"
              height="48"
              fill="#EFF6FF"
              stroke="#0F172A"
              strokeWidth="1.8"
            />
          ))}
          <text x="140" y="106" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>
            Perimeter = 40 cm (4 identical squares)
          </text>
        </svg>
      )}

      {id === 'paperA_rect_3to1' && (
        <svg viewBox="0 0 290 144" className="h-auto w-full max-w-[300px]" role="img" aria-label="Rectangle with length equal to three times its width and perimeter 48 cm">
          <rect x="46" y="34" width="198" height="66" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" />
          {/* Light 3-part subdivision markers */}
          <line x1="112" y1="34" x2="112" y2="100" stroke="#93C5FD" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="178" y1="34" x2="178" y2="100" stroke="#93C5FD" strokeWidth="1.4" strokeDasharray="4 3" />
          {/* Equal unit ticks */}
          <line x1="79" y1="29" x2="79" y2="39" stroke="#1D4ED8" strokeWidth="1.8" />
          <line x1="145" y1="29" x2="145" y2="39" stroke="#1D4ED8" strokeWidth="1.8" />
          <line x1="211" y1="29" x2="211" y2="39" stroke="#1D4ED8" strokeWidth="1.8" />
          <line x1="41" y1="67" x2="51" y2="67" stroke="#1D4ED8" strokeWidth="1.8" />
          <line x1="239" y1="67" x2="249" y2="67" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="145" y="21" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>3 equal parts</text>
          <text x="27" y="71" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>1 part</text>
          <text x="145" y="126" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>
            Perimeter = 48 cm
          </text>
        </svg>
      )}

      {id === 'paperA_square_4strips' && (
        <svg viewBox="0 0 280 182" className="h-auto w-full max-w-[270px]" role="img" aria-label="Square of perimeter 48 cm cut into 4 identical rectangular strips by 3 parallel cuts">
          <rect x="76" y="20" width="128" height="128" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          {/* Highlight one strip */}
          <rect x="76" y="20" width="32" height="128" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
          {/* 3 parallel cuts */}
          <line x1="108" y1="20" x2="108" y2="148" stroke="#1D4ED8" strokeWidth="1.6" strokeDasharray="5 3" />
          <line x1="140" y1="20" x2="140" y2="148" stroke="#1D4ED8" strokeWidth="1.6" strokeDasharray="5 3" />
          <line x1="172" y1="20" x2="172" y2="148" stroke="#1D4ED8" strokeWidth="1.6" strokeDasharray="5 3" />
          <text x="92" y="88" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_FONT}>?</text>
          <text x="140" y="170" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>
            Square perimeter = 48 cm (4 identical strips)
          </text>
        </svg>
      )}

      {id === 'paperA_overlap_9x9' && (
        <svg viewBox="0 0 280 198" className="h-auto w-full max-w-[280px]" role="img" aria-label="Two 9 cm by 9 cm squares overlapping in a 3 cm by 3 cm square">
          {/* Square 1: 90x90 */}
          <rect x="58" y="26" width="90" height="90" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" />
          {/* Square 2: 90x90 */}
          <rect x="118" y="86" width="90" height="90" fill="#EFF6FF" fillOpacity="0.85" stroke="#0F172A" strokeWidth="2" />
          {/* 3x3 Overlap: 30x30 */}
          <rect x="118" y="86" width="30" height="30" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="2" />
          <text x="103" y="19" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>9 cm</text>
          <text x="40" y="75" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>9 cm</text>
          <text x="163" y="192" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>9 cm</text>
          <text x="228" y="135" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>9 cm</text>
          {/* Overlap callout */}
          <line x1="148" y1="86" x2="176" y2="62" stroke="#1D4ED8" strokeWidth="1.2" />
          <text x="208" y="56" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>3 cm × 3 cm</text>
          <text x="208" y="70" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>overlap</text>
        </svg>
      )}

      {id === 'paperA_l_cutout_10x8' && (
        <svg viewBox="0 0 280 186" className="h-auto w-full max-w-[280px]" role="img" aria-label="L shape formed by cutting a 4 cm by 3 cm rectangle from the corner of a 10 cm by 8 cm rectangle">
          {/* Missing corner dashed */}
          <rect x="156" y="28" width="64" height="48" fill="none" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* L-shape polygon */}
          <polygon points="60,28 156,28 156,76 220,76 220,156 60,156" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Labels */}
          <text x="140" y="175" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>10 cm</text>
          <text x="41" y="96" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>8 cm</text>
          <text x="188" y="21" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>4 cm</text>
          <text x="239" y="56" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>3 cm</text>
        </svg>
      )}

      {id === 'paperA_cube_3x3_painted' && (
        <IsoVoxelCube
          size={3}
          isPresent={() => true}
          palette="blue"
          label="Solid 3 by 3 by 3 cube painted blue on all outer faces"
          caption="3 × 3 × 3 cube painted blue on all 6 faces"
        />
      )}

      {id === 'paperA_cube_3x3_4corners' && (
        <IsoVoxelCube
          size={3}
          isPresent={(x, y, z) => !(z === 2 && (x === 0 || x === 2) && (y === 0 || y === 2))}
          label="3 by 3 by 3 cube with all 4 corner unit cubes on the top layer removed"
          caption="3 × 3 × 3 cube with all 4 top corners removed"
        />
      )}

      {id === 'paperA_frog_stairs_6' && (
        <svg viewBox="0 0 300 180" className="h-auto w-full max-w-[310px]" role="img" aria-label="6 step staircase where a frog can jump 1 step or 2 steps at a time">
          {/* Staircase silhouette */}
          <polyline
            points="26,150 64,150 64,132 100,132 100,114 136,114 136,96 172,96 172,78 208,78 208,60 244,60 244,42 276,42 276,150 26,150"
            fill="#EFF6FF"
            stroke="#0F172A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Step labels */}
          <text x="44" y="143" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#64748B" fontFamily={MATH_FONT}>Start</text>
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <text
              key={n}
              x={82 + (n - 1) * 36}
              y={146 - (n - 1) * 18}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="600"
              fill="#0F172A"
              fontFamily={MATH_FONT}
            >
              {n}
            </text>
          ))}
          {/* Sample +1 jump arc */}
          <path d="M 46 146 Q 60 112 78 128" fill="none" stroke="#1D4ED8" strokeWidth="1.8" />
          <polygon points="78,128 71,126 75,121" fill="#1D4ED8" />
          <text x="53" y="114" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>+1</text>
          {/* Sample +2 jump arc */}
          <path d="M 86 128 Q 116 74 150 92" fill="none" stroke="#2563EB" strokeWidth="1.8" strokeDasharray="4 2" />
          <polygon points="150,92 142,91 146,85" fill="#2563EB" />
          <text x="112" y="84" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#2563EB" fontFamily={MATH_FONT}>+2</text>
          <text x="150" y="170" textAnchor="middle" fontSize="11.5" fill="#64748B" fontFamily={MATH_FONT}>
            Each jump climbs 1 step or 2 steps to reach Step 6
          </text>
        </svg>
      )}

      {id === 'paperA_grid_3x3_squares' && (
        <svg viewBox="0 0 220 176" className="h-auto w-full max-w-[220px]" role="img" aria-label="3 by 3 grid made of 9 unit squares">
          <rect x="50" y="18" width="120" height="120" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" />
          {[1, 2].map((i) => (
            <g key={i}>
              <line x1={50 + i * 40} y1="18" x2={50 + i * 40} y2="138" stroke="#0F172A" strokeWidth="1.6" />
              <line x1="50" y1={18 + i * 40} x2="170" y2={18 + i * 40} stroke="#0F172A" strokeWidth="1.6" />
            </g>
          ))}
          <text x="110" y="162" textAnchor="middle" fontSize="12" fill="#64748B" fontFamily={MATH_FONT}>
            3 × 3 grid of unit squares
          </text>
        </svg>
      )}

      {id === 'paperA_grid_3x3_pass_2_1' && (
        <svg viewBox="0 0 250 200" className="h-auto w-full max-w-[250px]" role="img" aria-label="3 by 3 coordinate grid from (0,0) to (3,3) passing through (2,1)">
          {/* Grid lines: origin (62, 160), cell = 42 */}
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <line x1={62 + i * 42} y1="34" x2={62 + i * 42} y2="160" stroke="#CBD5E1" strokeWidth="1.6" />
              <line x1="62" y1={160 - i * 42} x2="188" y2={160 - i * 42} stroke="#CBD5E1" strokeWidth="1.6" />
            </g>
          ))}
          <rect x="62" y="34" width="126" height="126" fill="none" stroke="#0F172A" strokeWidth="1.8" />
          {/* Start (0,0) */}
          <circle cx="62" cy="160" r="5" fill="#0F172A" />
          <text x="44" y="177" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>(0, 0)</text>
          {/* End (3,3) */}
          <circle cx="188" cy="34" r="5" fill="#0F172A" />
          <text x="207" y="24" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>(3, 3)</text>
          {/* Required point (2,1) -> (62 + 84, 160 - 42) = (146, 118) */}
          <circle cx="146" cy="118" r="8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
          <circle cx="146" cy="118" r="3.5" fill="#1D4ED8" />
          <text x="166" y="135" fontSize="11.5" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_FONT}>(2, 1)</text>
          <text x="125" y="193" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Move Right (→) or Up (↑) only</text>
        </svg>
      )}

      {/* ==================== PAPER B EXTRA (12) ==================== */}

      {id === 'paperB_notch_18x12' && (
        <svg viewBox="0 0 290 184" className="h-auto w-full max-w-[290px]" role="img" aria-label="18 cm by 12 cm rectangle with a 5 cm by 5 cm square notch cut inward from the top 18 cm side">
          {/* Dashed top opening */}
          <line x1="120" y1="30" x2="170" y2="30" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 3" />
          <polygon
            points="55,30 120,30 120,80 170,80 170,30 235,30 235,150 55,150"
            fill="#EFF6FF"
            stroke="#0F172A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <text x="145" y="170" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>18 cm</text>
          <text x="34" y="94" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>12 cm</text>
          <text x="145" y="72" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>5 cm</text>
          <text x="187" y="59" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>5 cm</text>
        </svg>
      )}

      {id === 'paperB_nested_squares_10' && (
        <svg viewBox="0 0 260 182" className="h-auto w-full max-w-[250px]" role="img" aria-label="Outer 10 cm square enclosing a second midpoint square and a shaded third midpoint square">
          {/* Outer square: 130x130 */}
          <rect x="65" y="20" width="130" height="130" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          {/* Second midpoint square */}
          <polygon points="130,20 195,85 130,150 65,85" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.8" />
          {/* Third midpoint square (shaded) */}
          <rect x="97.5" y="52.5" width="65" height="65" fill="#BFDBFE" stroke="#1E3A8A" strokeWidth="2" />
          {/* Midpoint dots */}
          {[[130, 20], [195, 85], [130, 150], [65, 85]].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="2.8" fill="#1D4ED8" />
          ))}
          <text x="130" y="90" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1E3A8A" fontFamily={MATH_FONT}>?</text>
          <text x="130" y="170" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>10 cm</text>
          <text x="44" y="89" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>10 cm</text>
        </svg>
      )}

      {id === 'paperB_six_squares_2x3' && (
        <svg viewBox="0 0 260 150" className="h-auto w-full max-w-[260px]" role="img" aria-label="2 by 3 grid of six identical squares forming a rectangle of perimeter 50 cm">
          {[0, 1].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={61 + c * 46}
                y={22 + r * 46}
                width="46"
                height="46"
                fill="#EFF6FF"
                stroke="#0F172A"
                strokeWidth="1.8"
              />
            ))
          )}
          <text x="130" y="136" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>
            Perimeter = 50 cm (6 identical squares)
          </text>
        </svg>
      )}

      {id === 'paperB_transversal_52' && (
        <svg viewBox="0 0 280 176" className="h-auto w-full max-w-[280px]" role="img" aria-label="Two parallel lines crossed by a transversal forming an acute 52 degree angle and an adjacent obtuse angle">
          {/* Two parallel horizontal lines */}
          <line x1="28" y1="58" x2="252" y2="58" stroke="#0F172A" strokeWidth="2" />
          <line x1="28" y1="132" x2="252" y2="132" stroke="#0F172A" strokeWidth="2" />
          {/* Parallel arrows */}
          <polyline points="222,53 230,58 222,63" fill="none" stroke="#0F172A" strokeWidth="1.6" />
          <polyline points="222,127 230,132 222,137" fill="none" stroke="#0F172A" strokeWidth="1.6" />
          {/* Transversal at 52 deg through (148, 58) and (90, 132) */}
          <line x1="184" y1="12" x2="66" y2="162" stroke="#1D4ED8" strokeWidth="2" />
          {/* Acute 52 deg arc (upper right at (148,58)) */}
          <path d="M 172 58 A 24 24 0 0 0 162.8 39.1" fill="#DBEAFE" fillOpacity="0.65" stroke="#1D4ED8" strokeWidth="1.6" />
          {/* Obtuse ? arc (upper left at (148,58)) */}
          <path d="M 162.8 39.1 A 24 24 0 0 0 124 58" fill="#FEF3C7" fillOpacity="0.7" stroke="#B45309" strokeWidth="1.6" />
          <text x="191" y="48" fontSize="13" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>52°</text>
          <text x="116" y="40" textAnchor="middle" fontSize="14" fontWeight="700" fill="#B45309" fontFamily={MATH_FONT}>?</text>
        </svg>
      )}

      {id === 'paperB_four_rects_12_18_20' && (
        <svg viewBox="0 0 280 166" className="h-auto w-full max-w-[280px]" role="img" aria-label="Rectangle divided into four sub-rectangles with areas 12, 18, 20, and unknown">
          <rect x="44" y="20" width="192" height="124" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          {/* Bottom-right shaded */}
          <rect x="122" y="72" width="114" height="72" fill="#DBEAFE" />
          {/* Dividing lines */}
          <line x1="122" y1="20" x2="122" y2="144" stroke="#0F172A" strokeWidth="1.8" />
          <line x1="44" y1="72" x2="236" y2="72" stroke="#0F172A" strokeWidth="1.8" />
          <text x="83" y="51" textAnchor="middle" fontSize="13.5" fill="#0F172A" fontFamily={MATH_FONT}>12 cm²</text>
          <text x="179" y="51" textAnchor="middle" fontSize="13.5" fill="#0F172A" fontFamily={MATH_FONT}>18 cm²</text>
          <text x="83" y="113" textAnchor="middle" fontSize="13.5" fill="#0F172A" fontFamily={MATH_FONT}>20 cm²</text>
          <text x="179" y="114" textAnchor="middle" fontSize="16" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_FONT}>?</text>
        </svg>
      )}

      {id === 'paperB_pinwheel_14_4' && (
        <svg viewBox="0 0 270 190" className="h-auto w-full max-w-[260px]" role="img" aria-label="Four identical rectangles surrounding a 4 cm by 4 cm square hole to form a 14 cm by 14 cm square">
          {/* 4 identical 90x50 rectangles inside 140x140 outer square */}
          <rect x="65" y="18" width="90" height="50" fill="#EFF6FF" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="155" y="18" width="50" height="90" fill="#DBEAFE" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="115" y="108" width="90" height="50" fill="#EFF6FF" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="65" y="68" width="50" height="90" fill="#DBEAFE" stroke="#0F172A" strokeWidth="1.8" />
          {/* Inner 4x4 hole */}
          <rect x="115" y="68" width="40" height="40" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="135" y="92" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>4 cm</text>
          <text x="135" y="178" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>14 cm</text>
          <text x="42" y="92" textAnchor="middle" fontSize="13" fill="#0F172A" fontFamily={MATH_FONT}>14 cm</text>
        </svg>
      )}

      {id === 'paperB_cube_4x4_painted' && (
        <IsoVoxelCube
          size={4}
          isPresent={() => true}
          palette="red"
          label="Solid 4 by 4 by 4 cube painted red on all six outer faces"
          caption="4 × 4 × 4 cube painted red on all 6 faces"
        />
      )}

      {id === 'paperB_cube_4x4_corner_2x2' && (
        <IsoVoxelCube
          size={4}
          isPresent={(x, y, z) => !(x >= 2 && y >= 2 && z >= 2)}
          label="4 by 4 by 4 cube with a 2 by 2 by 2 cube removed from one corner"
          caption="4 × 4 × 4 cube with a 2 × 2 × 2 corner removed"
        />
      )}

      {id === 'paperB_grid_5x2' && (
        <svg viewBox="0 0 290 156" className="h-auto w-full max-w-[290px]" role="img" aria-label="5 by 2 coordinate grid from (0,0) to (5,2)">
          {[0, 1, 2, 3, 4, 5].map((c) => (
            <line key={`v-${c}`} x1={45 + c * 40} y1="34" x2={45 + c * 40} y2="114" stroke="#CBD5E1" strokeWidth="1.6" />
          ))}
          {[0, 1, 2].map((r) => (
            <line key={`h-${r}`} x1="45" y1={114 - r * 40} x2="245" y2={114 - r * 40} stroke="#CBD5E1" strokeWidth="1.6" />
          ))}
          <rect x="45" y="34" width="200" height="80" fill="none" stroke="#0F172A" strokeWidth="1.8" />
          <circle cx="45" cy="114" r="4.8" fill="#1D4ED8" />
          <text x="34" y="132" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>(0, 0)</text>
          <circle cx="245" cy="34" r="4.8" fill="#1D4ED8" />
          <text x="256" y="23" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>(5, 2)</text>
          <text x="145" y="148" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>5 × 2 grid (Right or Up only)</text>
        </svg>
      )}

      {id === 'paperB_grid_4x3_pass_2_1' && (
        <svg viewBox="0 0 280 194" className="h-auto w-full max-w-[270px]" role="img" aria-label="4 by 3 coordinate grid from (0,0) to (4,3) passing through (2,1)">
          {[0, 1, 2, 3, 4].map((c) => (
            <line key={`v-${c}`} x1={58 + c * 40} y1="32" x2={58 + c * 40} y2="152" stroke="#CBD5E1" strokeWidth="1.6" />
          ))}
          {[0, 1, 2, 3].map((r) => (
            <line key={`h-${r}`} x1="58" y1={152 - r * 40} x2="218" y2={152 - r * 40} stroke="#CBD5E1" strokeWidth="1.6" />
          ))}
          <rect x="58" y="32" width="160" height="120" fill="none" stroke="#0F172A" strokeWidth="1.8" />
          <circle cx="58" cy="152" r="4.8" fill="#0F172A" />
          <text x="42" y="170" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>(0, 0)</text>
          <circle cx="218" cy="32" r="4.8" fill="#0F172A" />
          <text x="236" y="22" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>(4, 3)</text>
          {/* Pass through (2,1) -> (138, 112) */}
          <circle cx="138" cy="112" r="8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
          <circle cx="138" cy="112" r="3.2" fill="#1D4ED8" />
          <text x="158" y="128" fontSize="11.5" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_FONT}>(2, 1)</text>
          <text x="140" y="186" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Must pass through (2, 1)</text>
        </svg>
      )}

      {id === 'paperB_grid_4x3_avoid_2_2' && (
        <svg viewBox="0 0 280 194" className="h-auto w-full max-w-[270px]" role="img" aria-label="4 by 3 coordinate grid from (0,0) to (4,3) avoiding blocked point (2,2)">
          {[0, 1, 2, 3, 4].map((c) => (
            <line key={`v-${c}`} x1={58 + c * 40} y1="32" x2={58 + c * 40} y2="152" stroke="#CBD5E1" strokeWidth="1.6" />
          ))}
          {[0, 1, 2, 3].map((r) => (
            <line key={`h-${r}`} x1="58" y1={152 - r * 40} x2="218" y2={152 - r * 40} stroke="#CBD5E1" strokeWidth="1.6" />
          ))}
          <rect x="58" y="32" width="160" height="120" fill="none" stroke="#0F172A" strokeWidth="1.8" />
          <circle cx="58" cy="152" r="4.8" fill="#0F172A" />
          <text x="42" y="170" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>(0, 0)</text>
          <circle cx="218" cy="32" r="4.8" fill="#0F172A" />
          <text x="236" y="22" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>(4, 3)</text>
          {/* Blocked (2,2) -> (138, 72) */}
          <circle cx="138" cy="72" r="8" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.6" />
          <line x1="133" y1="67" x2="143" y2="77" stroke="#DC2626" strokeWidth="2.2" />
          <line x1="143" y1="67" x2="133" y2="77" stroke="#DC2626" strokeWidth="2.2" />
          <text x="158" y="64" fontSize="11.5" fontWeight="700" fill="#DC2626" fontFamily={MATH_FONT}>(2, 2)</text>
          <text x="140" y="186" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>Avoid blocked point (2, 2)</text>
        </svg>
      )}

      {id === 'paperB_grid_3x4_rects' && (
        <svg viewBox="0 0 260 174" className="h-auto w-full max-w-[260px]" role="img" aria-label="3 by 4 grid of unit squares">
          <rect x="50" y="20" width="160" height="120" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" />
          {[1, 2, 3].map((c) => (
            <line key={`v-${c}`} x1={50 + c * 40} y1="20" x2={50 + c * 40} y2="140" stroke="#0F172A" strokeWidth="1.5" />
          ))}
          {[1, 2].map((r) => (
            <line key={`h-${r}`} x1="50" y1={20 + r * 40} x2="210" y2={20 + r * 40} stroke="#0F172A" strokeWidth="1.5" />
          ))}
          <text x="130" y="162" textAnchor="middle" fontSize="12" fill="#64748B" fontFamily={MATH_FONT}>
            3 × 4 grid of unit squares
          </text>
        </svg>
      )}

      {/* ==================== PAPER C EXTRA (9) ==================== */}

      {id === 'paperC_square_mid_abm' && (
        <svg viewBox="0 0 260 186" className="h-auto w-full max-w-[250px]" role="img" aria-label="Square ABCD of side 12 cm with midpoint M on CD and shaded triangle ABM">
          <rect x="70" y="28" width="120" height="120" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          {/* Shaded triangle ABM */}
          <polygon points="70,148 190,148 130,28" fill="#BFDBFE" fillOpacity="0.8" stroke="#1D4ED8" strokeWidth="1.8" />
          {/* Midpoint ticks on DM and MC */}
          <line x1="100" y1="23" x2="100" y2="33" stroke="#0F172A" strokeWidth="1.6" />
          <line x1="160" y1="23" x2="160" y2="33" stroke="#0F172A" strokeWidth="1.6" />
          <circle cx="130" cy="28" r="3.2" fill="#1D4ED8" />
          {/* Vertices */}
          <text x="56" y="156" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="196" y="156" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="196" y="28" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="55" y="28" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="130" y="18" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">M</text>
          <text x="130" y="168" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>12 cm</text>
          <text x="215" y="92" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>12 cm</text>
        </svg>
      )}

      {id === 'paperC_semicircle_14' && (
        <svg viewBox="0 0 280 154" className="h-auto w-full max-w-[280px]" role="img" aria-label="Semicircle of radius 14 cm including its straight diameter">
          <path d="M 56 122 A 84 84 0 0 1 224 122 Z" fill="#EFF6FF" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Radius */}
          <line x1="140" y1="122" x2="224" y2="122" stroke="#1D4ED8" strokeWidth="2.2" />
          <circle cx="140" cy="122" r="3.2" fill="#0F172A" />
          <text x="140" y="140" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">O</text>
          <text x="182" y="114" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>14 cm</text>
        </svg>
      )}

      {id === 'paperC_annulus_14_7' && (
        <svg viewBox="0 0 260 184" className="h-auto w-full max-w-[250px]" role="img" aria-label="Circular ring bounded by two concentric circles of radii 14 cm and 7 cm">
          <circle cx="130" cy="92" r="72" fill="#BFDBFE" stroke="#0F172A" strokeWidth="2" />
          <circle cx="130" cy="92" r="36" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
          <circle cx="130" cy="92" r="3" fill="#0F172A" />
          {/* Inner radius right */}
          <line x1="130" y1="92" x2="166" y2="92" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="148" y="85" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>7 cm</text>
          {/* Outer radius upper-left */}
          <line x1="130" y1="92" x2="79.1" y2="41.1" stroke="#0F172A" strokeWidth="1.6" strokeDasharray="4 2" />
          <text x="90" y="69" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>14 cm</text>
        </svg>
      )}

      {id === 'paperC_iso_ade_40' && (
        <svg viewBox="0 0 280 190" className="h-auto w-full max-w-[280px]" role="img" aria-label="Isosceles triangle ABC with AB equal to AC, AD equal to AE, angle BAD equal to 40 degrees">
          {/* Exact geometry: A(140,26), B(55,162), C(225,162), D(159,162), E(213,142.4) */}
          <polygon points="140,26 55,162 225,162" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <line x1="140" y1="26" x2="159" y2="162" stroke="#1D4ED8" strokeWidth="1.8" />
          <line x1="159" y1="162" x2="213" y2="142.4" stroke="#1D4ED8" strokeWidth="1.8" />
          {/* Angle BAD = 40 deg arc */}
          <path d="M 124.2 51.3 A 30 30 0 0 0 144.2 55.7" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="122" y="72" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>40°</text>
          {/* Angle CDE = ? arc */}
          <path d="M 183 162 A 24 24 0 0 0 181.5 153.8" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.5" />
          <text x="195" y="158" fontSize="12" fontWeight="700" fill="#B45309" fontFamily={MATH_FONT}>?</text>
          {/* Equal ticks AB = AC (single) */}
          <line x1="93" y1="91" x2="103" y2="97" stroke="#0F172A" strokeWidth="1.6" />
          <line x1="187" y1="91" x2="177" y2="97" stroke="#0F172A" strokeWidth="1.6" />
          {/* Vertices */}
          <text x="140" y="18" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="43" y="169" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="232" y="169" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="159" y="178" textAnchor="middle" fontSize="13" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="223" y="143" fontSize="13" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="140" y="188" textAnchor="middle" fontSize="10.5" fill="#64748B" fontFamily={MATH_FONT}>
            <M>AB</M> = <M>AC</M>, <M>AD</M> = <M>AE</M>
          </text>
        </svg>
      )}

      {id === 'paperC_four_quarters_28' && (
        <svg viewBox="0 0 260 184" className="h-auto w-full max-w-[250px]" role="img" aria-label="28 cm square with four quarter circles of radius 14 cm centered at the vertices">
          {/* Shaded square background, then 4 white quarter circles */}
          <rect x="64" y="20" width="132" height="132" fill="#BFDBFE" stroke="#0F172A" strokeWidth="2" />
          <path d="M 64 20 L 130 20 A 66 66 0 0 1 64 86 Z" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.6" />
          <path d="M 196 20 L 196 86 A 66 66 0 0 1 130 20 Z" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.6" />
          <path d="M 196 152 L 130 152 A 66 66 0 0 1 196 86 Z" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.6" />
          <path d="M 64 152 L 64 86 A 66 66 0 0 1 130 152 Z" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.6" />
          <rect x="64" y="20" width="132" height="132" fill="none" stroke="#0F172A" strokeWidth="2" />
          <text x="130" y="91" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1E3A8A" fontFamily={MATH_FONT}>?</text>
          <text x="130" y="172" textAnchor="middle" fontSize="12.5" fill="#0F172A" fontFamily={MATH_FONT}>28 cm</text>
          <text x="97" y="14" textAnchor="middle" fontSize="11" fill="#1D4ED8" fontFamily={MATH_FONT}>14 cm</text>
        </svg>
      )}

      {id === 'paperC_inscribed_square_10' && (
        <svg viewBox="0 0 250 184" className="h-auto w-full max-w-[240px]" role="img" aria-label="Square inscribed inside a circle of radius 10 cm">
          <circle cx="125" cy="92" r="70" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />
          {/* Exact inscribed square: 70/sqrt(2) = 49.5 */}
          <rect x="75.5" y="42.5" width="99" height="99" fill="#DBEAFE" fillOpacity="0.8" stroke="#1D4ED8" strokeWidth="2" />
          <circle cx="125" cy="92" r="3" fill="#0F172A" />
          <line x1="125" y1="92" x2="174.5" y2="42.5" stroke="#0F172A" strokeWidth="1.6" strokeDasharray="4 3" />
          <text x="157" y="76" fontSize="12" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>10 cm</text>
          <text x="115" y="96" textAnchor="end" fontSize="12" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">O</text>
        </svg>
      )}

      {id === 'paperC_quad_diag_15_25_40' && (
        <svg viewBox="0 0 280 198" className="h-auto w-full max-w-[280px]" role="img" aria-label="Convex quadrilateral ABCD with diagonals intersecting at E and triangle areas 15, 25, 40, and unknown">
          {/* Exact area proportions 15:25:40:24 -> E(132,92), A(84,60), B(172,42), C(212,145), D(68,172) */}
          <polygon points="84,60 172,42 212,145 68,172" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          {/* Shade unknown triangle ADE */}
          <polygon points="84,60 68,172 132,92" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.4" />
          {/* Diagonals */}
          <line x1="84" y1="60" x2="212" y2="145" stroke="#0F172A" strokeWidth="1.7" />
          <line x1="172" y1="42" x2="68" y2="172" stroke="#0F172A" strokeWidth="1.7" />
          <circle cx="132" cy="92" r="3.2" fill="#1D4ED8" />
          {/* Areas */}
          <text x="130" y="67" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>15</text>
          <text x="174" y="96" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>25</text>
          <text x="142" y="142" textAnchor="middle" fontSize="12" fill="#0F172A" fontFamily={MATH_FONT}>40</text>
          <text x="95" y="114" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1D4ED8" fontFamily={MATH_FONT}>?</text>
          {/* Vertices */}
          <text x="72" y="55" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="177" y="37" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="219" y="152" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="54" y="180" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="132" y="109" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
        </svg>
      )}

      {id === 'paperC_tri_ratio_2_3_mid' && (
        <svg viewBox="0 0 280 186" className="h-auto w-full max-w-[280px]" role="img" aria-label="Triangle ABC with D on BC in ratio 2 to 3, E midpoint of AD, and shaded triangle BDE">
          {/* A(128,24), B(48,150), C(238,150), D(124,150), E(126,87) */}
          <polygon points="128,24 48,150 238,150" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="48,150 124,150 126,87" fill="#BFDBFE" stroke="#1D4ED8" strokeWidth="1.6" />
          <line x1="128" y1="24" x2="124" y2="150" stroke="#0F172A" strokeWidth="1.8" />
          {/* Equal ticks on AE and ED */}
          <line x1="122" y1="55" x2="132" y2="55" stroke="#1D4ED8" strokeWidth="1.6" />
          <line x1="120" y1="119" x2="130" y2="119" stroke="#1D4ED8" strokeWidth="1.6" />
          <circle cx="126" cy="87" r="3" fill="#1D4ED8" />
          <text x="128" y="16" textAnchor="middle" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">A</text>
          <text x="35" y="156" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">B</text>
          <text x="245" y="156" fontSize="13" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">C</text>
          <text x="124" y="166" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">D</text>
          <text x="136" y="90" fontSize="12.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_ITALIC_FONT} fontStyle="italic">E</text>
          <text x="86" y="166" textAnchor="middle" fontSize="11.5" fill="#1D4ED8" fontFamily={MATH_FONT}>2</text>
          <text x="181" y="166" textAnchor="middle" fontSize="11.5" fill="#1D4ED8" fontFamily={MATH_FONT}>3</text>
          <text x="140" y="182" textAnchor="middle" fontSize="11" fill="#64748B" fontFamily={MATH_FONT}>
            [<M>ABC</M>] = 60 cm², <M>BD</M> : <M>DC</M> = 2 : 3
          </text>
        </svg>
      )}

      {id === 'paperC_parallel_5_6_pts' && (
        <svg viewBox="0 0 290 144" className="h-auto w-full max-w-[300px]" role="img" aria-label="Two parallel lines with 5 distinct points on the top line and 6 distinct points on the bottom line">
          <line x1="26" y1="40" x2="264" y2="40" stroke="#0F172A" strokeWidth="1.8" />
          <line x1="26" y1="108" x2="264" y2="108" stroke="#0F172A" strokeWidth="1.8" />
          {/* Sample dashed triangle */}
          <polygon points="65,40 145,40 117,108" fill="#DBEAFE" fillOpacity="0.55" stroke="#1D4ED8" strokeWidth="1.5" strokeDasharray="4 3" />
          {/* 5 top points */}
          {[65, 105, 145, 185, 225].map((x, idx) => (
            <circle key={`t-${idx}`} cx={x} cy="40" r="4.2" fill="#1D4ED8" />
          ))}
          {/* 6 bottom points */}
          {[45, 85, 125, 165, 205, 245].map((x, idx) => (
            <circle key={`b-${idx}`} cx={x} cy="108" r="4.2" fill="#0F172A" />
          ))}
          <text x="145" y="24" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1D4ED8" fontFamily={MATH_FONT}>5 points</text>
          <text x="145" y="132" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0F172A" fontFamily={MATH_FONT}>6 points</text>
        </svg>
      )}
    </>
  );
}
