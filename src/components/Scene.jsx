import { memo } from 'react'

// The illustrated building. `stage` runs 0-5 and matches the order in data/services.js.
// `view` crops the drawing, so the same artwork serves the hero, page banners and cards.

const G = 550 // ground level
const FH = 46
const FLOORS = 8
const X = 800
const BAY = 55
const BAYS = 8
const W = BAY * BAYS

const SKY = ['#e6ebf0', '#d9e5f0', '#c6ddf4', '#b4d3f4', '#0a1c38', '#d3e4f3']
const GLASS = ['#2f6db5', '#4583c9', '#245a9a', '#69a0dc']
const INK = '#14181d'
const ACCENT = '#0f56c9'
const VEST = '#ffc23d'
const LIT = '#ffd27a'
const CONCRETE = '#eef1ef'

const on = (v, d = 0) => ({ opacity: v ? 1 : 0, transition: `opacity .45s ease ${v ? d : 0}ms` })
const noise = (a, b) => (a * 7 + b * 13 + a * b * 5) % 11

function Person({ x, y = G, hat = false, c = INK }) {
  return (
    <g transform={`translate(${x} ${y})`} fill={c}>
      <path d="M-4 0V-13L-5 -24H5L4 -13V0H1V-12H-1V0z" />
      {hat && <path d="M-5 -25H5V-13H-5z" fill={VEST} />}
      <circle cy="-29" r="4" />
      {hat && <path d="M-6 -30a6 6 0 0 1 12 0z" fill="#fff" />}
    </g>
  )
}

function Tree({ x, s = 1 }) {
  return (
    <g transform={`translate(${x} ${G}) scale(${s})`}>
      <path d="M-2 0V-40H2V0z" fill="#5b4636" />
      <ellipse cy="-52" rx="19" ry="26" fill="#3f7d5b" />
      <path d="M0 -78a19 26 0 0 1 0 52z" fill="#33694b" />
    </g>
  )
}

const SKYLINE = [[0, 90, 120], [80, 60, 190], [150, 110, 95], [270, 50, 160], [330, 90, 110], [430, 70, 210], [510, 120, 130], [620, 60, 230], [690, 100, 150], [1230, 70, 250], [1290, 90, 160], [1370, 70, 210]]

function Scene({ stage = 2, view = '0 0 1440 640', fit = 'xMaxYMax slice', label, className }) {
  const s = stage
  const night = s === 4
  const built = s >= 3
  const top = G - FLOORS * FH
  const frameFloors = s < 2 ? 0 : s === 2 ? 6 : FLOORS
  const glassFloors = s < 2 ? 0 : s === 2 ? 3 : FLOORS
  const fill = { transition: 'fill .6s ease' }

  return (
    <svg className={className} viewBox={view} preserveAspectRatio={fit} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <rect x="-1500" y="-900" width="4500" height="1500" fill={SKY[s]} style={fill} />
      <circle cx={[1330, 1240, 1130, 1010, 720, 690][s]} cy={[430, 250, 90, 80, 110, 130][s]} r={night ? 26 : 40} fill={night ? '#eef1ef' : '#ffffff'} style={{ transition: 'all .8s ease' }} />
      <g fill={night ? '#050d1c' : INK} opacity={night ? 1 : 0.12} style={{ transition: 'opacity .6s' }}>
        {SKYLINE.map(([x, w, h]) => <rect key={x} x={x} y={G - h} width={w} height={h} />)}
      </g>
      <g style={on(night)} fill={LIT} opacity=".7">
        {SKYLINE.filter(([x]) => x > 600).flatMap(([x, w, h], i) => [0, 1, 2, 3].map((k) => <rect key={`${x}-${k}`} x={x + 10 + ((k * 19) % (w - 20))} y={G - h + 16 + ((k * 31 + i * 9) % (h - 40))} width="5" height="7" />))}
      </g>

      {/* Below ground */}
      <rect x="-1500" y={G} width="4500" height="600" fill={INK} />
      <g fill="none" stroke="#4a5055" strokeWidth="2">
        <path d="M-200 582H620l40 10H1700M-200 618H500l60 -8H1700" />
      </g>
      <g style={on(s >= 1)}>
        {Array.from({ length: BAYS / 2 + 1 }, (_, i) => (
          <rect key={i} x={X - 7 + i * BAY * 2} y={G} width="14" height="70" fill={s === 1 ? 'none' : '#6d8a91'} stroke="#9fb6bb" strokeWidth="2" strokeDasharray={s === 1 ? '5 4' : undefined} />
        ))}
      </g>

      {/* Stage 1 and 2: the building as an intention */}
      <g style={on(s < 2)} fill="none" stroke={INK} strokeWidth="2" strokeDasharray="7 6">
        <path d={`M${X} ${G}V${top}H${X + W}V${G}M660 ${G}V${G - 3 * FH}H${X}`} />
      </g>
      <g style={on(s === 1, 120)}>
        <g stroke={INK} strokeWidth="1" opacity=".55">
          {Array.from({ length: FLOORS - 1 }, (_, i) => <path key={i} d={`M${X} ${G - (i + 1) * FH}H${X + W}`} />)}
          {Array.from({ length: BAYS - 1 }, (_, i) => <path key={i} d={`M${X + (i + 1) * BAY} ${top}V${G}`} />)}
        </g>
        <g stroke={ACCENT} strokeWidth="3" fill="none">
          <path d={`M${X} ${top - 26}H${X + W}M${X} ${top - 36}v20M${X + W} ${top - 36}v20`} />
          <path d={`M${X + W + 28} ${top}V${G}M${X + W + 18} ${top}h20M${X + W + 18} ${G}h20`} />
        </g>
        <g transform={`translate(690 ${G})`}>
          <path d="M-60 0V-36H20V0z" fill="#fff" /><path d="M-60 -36H20V-30H-60z" fill={ACCENT} />
          <path d="M-50 -24h18v12h-18zM-6 -26H10V0H-6z" fill={INK} />
        </g>
      </g>
      <g style={on(s === 0)}>
        {[X, X + 150, X + 300, X + W].map((x) => (
          <g key={x}><path d={`M${x} ${G}V${G - 34}`} stroke={INK} strokeWidth="4" /><path d={`M${x} ${G - 34}h24l-6 8 6 8h-24z`} fill={ACCENT} /></g>
        ))}
        <g stroke={INK} strokeWidth="4" fill="none"><path d={`M1040 ${G}L1056 ${G - 42}L1072 ${G}M1056 ${G - 42}V${G}`} /></g>
        <path d={`M1044 ${G - 56}h26v13h-26z`} fill={ACCENT} />
        <Person x={1090} hat />
        <Person x={880} hat />
        <path d={`M720 ${G}q14 -26 34 -20q16 -14 34 20z`} fill="#7f8d9b" />
      </g>

      {/* Low wing */}
      <g>
        {[0, 1, 2].map((f) => {
          const y = G - (f + 1) * FH
          return (
            <g key={f}>
              <g style={on(built, f * 60)}>
                {[0, 1, 2, 3].map((b) => <rect key={b} x={660 + b * 35} y={y} width="35" height={FH} fill={night ? (noise(f, b + 2) < 8 ? LIT : '#16345f') : GLASS[(f + b) % 4]} style={fill} />)}
              </g>
              <g style={on(s === 2 ? f < 2 : built, f * 60)} fill={night ? '#8b99ad' : CONCRETE}>
                <rect x="656" y={y} width="146" height="7" />
                {[0, 1, 2, 3].map((b) => <rect key={b} x={658 + b * 35} y={y} width="4" height={FH} />)}
              </g>
            </g>
          )
        })}
        <g style={on(s === 5, 200)}>
          {[0, 1, 2].map((k) => <path key={k} d={`M${668 + k * 44} ${G - 3 * FH}l10 -18h30l-10 18z`} fill="#111" stroke="#fff" strokeWidth="1.5" />)}
        </g>
      </g>

      {/* Tower */}
      {Array.from({ length: FLOORS }, (_, f) => {
        const y = G - (f + 1) * FH
        const renewed = s === 5 && f >= 4
        return (
          <g key={f}>
            <g style={on(f < glassFloors, f * 55)}>
              {Array.from({ length: BAYS }, (_, b) => {
                const n = noise(f + 1, b + 1)
                const col = night ? (n < 7 ? (n % 3 ? LIT : '#ffe3a8') : '#16345f') : GLASS[n % 4]
                return (
                  <g key={b}>
                    <rect x={X + b * BAY} y={y} width={BAY} height={FH} fill={col} style={fill} />
                    <rect x={X + b * BAY + 27} y={y} width="2" height={FH} fill={INK} opacity=".35" />
                    {night && n < 7 && n % 2 === 0 && <Person x={X + b * BAY + 15} y={y + FH} c="#6b4a22" />}
                  </g>
                )
              })}
            </g>
            <g style={on(renewed, 100 + f * 40)}>
              {Array.from({ length: BAYS }, (_, b) => <path key={b} d={`M${X + b * BAY + 33} ${y + 7}h18v${FH - 7}h-18z`} fill={(b + f) % 3 ? '#dfe9f5' : ACCENT} />)}
            </g>
            <g style={on(f < frameFloors, f * 55)} fill={night ? '#8b99ad' : CONCRETE}>
              <rect x={X - 5} y={y} width={W + 10} height="7" />
              {Array.from({ length: BAYS + 1 }, (_, b) => <rect key={b} x={X - 3 + b * BAY} y={y} width="6" height={FH} />)}
            </g>
          </g>
        )
      })}
      <g style={on(built, 400)}>
        <rect x={X - 5} y={top - 8} width={W + 10} height="10" fill={night ? '#8b99ad' : '#fff'} />
        <path d={`M${X + 40} ${top - 8}v-26h70v26zM${X + 130} ${top - 8}v-18h46v18zM${X + 330} ${top - 8}v-36h60v36z`} fill={night ? '#4a5a73' : '#9aa7b5'} />
        <rect x={X + 2 * BAY + 3} y={G - FH + 7} width={BAY * 2 - 6} height={FH - 7} fill={night ? '#fff0c9' : '#cfe6ec'} />
        <path d={`M${X + 2 * BAY + 52} ${G - FH + 7}h2v39h-2z`} fill={CONCRETE} />
        <path d={`M${X + 2 * BAY - 10} ${G - FH}h${BAY * 2 + 20}v8h-${BAY * 2 + 20}z`} fill={ACCENT} />
      </g>

      {/* Hand over: risers under test */}
      <g style={on(s === 3, 300)} fill="none" stroke={ACCENT} strokeWidth="5">
        <path d={`M${X + 5.5 * BAY} ${top - 30}V${G + 36}H${X + 2 * BAY}`} />
        {Array.from({ length: FLOORS }, (_, f) => {
          const y = G - f * FH - 20
          return <g key={f}><path d={`M${X + 5.5 * BAY} ${y}h${BAY * 1.5}`} strokeWidth="3" /><circle cx={X + 7 * BAY} cy={y} r="11" fill="#fff" strokeWidth="3" /><path d={`M${X + 7 * BAY - 5} ${y}l4 4 7 -8`} stroke={INK} strokeWidth="3" /></g>
        })}
      </g>

      {/* Build: crane, scaffold, people */}
      <g style={on(s === 2, 200)}>
        <g transform="translate(0 30)">
        <g stroke={ACCENT} strokeWidth="4" fill="none">
          <path d="M1290 520V96M1312 520V96" />
          <path strokeWidth="2.5" d={'M1290 520' + Array.from({ length: 19 }, (_, i) => `L${i % 2 ? 1290 : 1312} ${520 - (i + 1) * 22}`).join('')} />
          <path d="M850 112H1400M880 96H1301L1301 60L880 96M1301 60L1400 96V112" />
          <path strokeWidth="2.5" d={'M880 112' + Array.from({ length: 26 }, (_, i) => `L${896 + i * 16} ${i % 2 ? 112 : 96}`).join('')} />
        </g>
        <path d="M1316 114h26v26h-26z" fill={INK} /><path d="M1320 118h18v11h-18z" fill="#cfe6ec" />
        <path d="M1366 112h30v34h-30z" fill={INK} />
        <path d="M960 112V198M960 198L925 214M960 198L995 214" stroke={INK} strokeWidth="2" fill="none" />
        <path d="M912 214h96v9h-96z" fill={ACCENT} />
        </g>
        <g stroke={INK} strokeWidth="2.5" fill="none">
          <path d={`M1246 ${G}V${G - 6 * FH - 24}M1272 ${G}V${G - 6 * FH - 24}`} />
          {[0, 1, 2, 3, 4, 5].map((f) => <path key={f} d={`M1244 ${G - (f + 1) * FH}h30M1246 ${G - f * FH}l26 -${FH}`} />)}
        </g>
        {[[850, 6], [1050, 6], [1120, 6], [1150, 4], [1180, 3], [1259, 4]].map(([x, f]) => <Person key={x} x={x} y={G - f * FH} hat />)}
        <Person x={740} hat /><Person x={764} hat />
        <path d={`M560 ${G}v-14h64v14zM576 ${G - 14}v-14h48v14z`} fill={CONCRETE} />
      </g>

      {/* Occupied life */}
      <g style={on(built, 350)}>
        <Tree x={620} /><Tree x={582} s={0.75} /><Tree x={1300} s={1.1} /><Tree x={1352} s={0.8} />
        <Person x={940} /><Person x={962} /><Person x={760} />
      </g>
      <g style={on(night, 300)}>
        <g transform={`translate(1130 ${G})`}><path d="M0 -8V-44H58L76 -26V-8z" fill="#fff" /><path d="M58 -38l12 13H52v-13z" fill={INK} /><path d="M0 -22H76V-16H0z" fill={ACCENT} /><circle cx="17" cy="-8" r="8" fill="#071a24" /><circle cx="59" cy="-8" r="8" fill="#071a24" /></g>
        <Person x={1110} hat />
      </g>
      <g style={on(s === 5, 200)}>
        <path d={`M1020 ${G}V${G - 4 * FH - 20}H1262V${G}z`} fill={ACCENT} opacity=".28" />
        <g stroke={INK} strokeWidth="2.5" fill="none">
          {[1020, 1068, 1116, 1164, 1212, 1262].map((x) => <path key={x} d={`M${x} ${G}V${G - 4 * FH - 24}`} />)}
          {[1, 2, 3, 4].map((f) => <path key={f} d={`M1016 ${G - f * FH}H1266M1020 ${G - (f - 1) * FH}l48 -${FH}M1212 ${G - (f - 1) * FH}l50 -${FH}`} />)}
        </g>
        {[[1045, 4], [1140, 3], [1190, 2], [1090, 1]].map(([x, f]) => <Person key={x} x={x} y={G - f * FH} hat />)}
      </g>
    </svg>
  )
}

export default memo(Scene)
