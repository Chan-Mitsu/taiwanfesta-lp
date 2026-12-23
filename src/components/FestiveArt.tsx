import { useId } from 'react';
import { PETAL_CONFIG } from '../data/event';

/** 1種類のみ・10枚のゆっくり落ちる花びら（prefers-reduced-motionで停止） */
export function FallingPetals() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {PETAL_CONFIG.map((petal) => (
        <svg
          key={petal.id}
          viewBox="0 0 24 20"
          className="sakura-petal-item"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            animationDuration: `${petal.duration}s`,
            animationDelay: `-${petal.delay}s`,
          }}
        >
          <path
            d="M12 19C6.5 16.5 1.8 11.8 2.2 6.8C2.5 3.1 5.6 1 8.4 2.1C10 2.7 11.2 4.3 12 6.2C12.8 4.3 14 2.7 15.6 2.1C18.4 1 21.5 3.1 21.8 6.8C22.2 11.8 17.5 16.5 12 19Z"
            fill={petal.id % 2 === 0 ? '#F7B7BF' : '#FAD0D5'}
            fillOpacity={petal.opacity}
          />
        </svg>
      ))}
    </div>
  );
}

/** 提灯（SVGで表現する日台の赤い灯り） */
export function FestivalLantern({
  className = '',
  size = 'md',
}: {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const uid = useId().replace(/:/g, '');
  const glowId = `lanternGlow-${uid}`;
  const haloId = `lanternHalo-${uid}`;
  const dims =
    size === 'lg'
      ? 'w-14 h-20 sm:w-20 sm:h-28'
      : size === 'sm'
        ? 'w-8 h-12 sm:w-10 sm:h-14'
        : 'w-11 h-16 sm:w-16 sm:h-24';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 124"
      className={`lantern-sway pointer-events-none select-none ${dims} ${className}`}
    >
      <defs>
        <radialGradient id={glowId} cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#FFE694" />
          <stop offset="42%" stopColor="#F2B33D" />
          <stop offset="78%" stopColor="#E0402F" />
          <stop offset="100%" stopColor="#9A1F16" />
        </radialGradient>
        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F2B33D" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#E0402F" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Ambient halo */}
      <circle cx="40" cy="54" r="39" fill={`url(#${haloId})`} />
      {/* Hanging cord */}
      <line x1="40" y1="0" x2="40" y2="20" stroke="#F2B33D" strokeWidth="2.2" />
      {/* Top cap */}
      <rect x="27" y="19" width="26" height="6" rx="2" fill="#4A1712" stroke="#F2B33D" strokeWidth="1" />
      {/* Body */}
      <ellipse cx="40" cy="55" rx="25" ry="30" fill={`url(#${glowId})`} stroke="#B0291E" strokeWidth="1.2" />
      {/* Ribs */}
      <ellipse cx="40" cy="55" rx="15" ry="30" fill="none" stroke="#9A1F16" strokeWidth="1" strokeOpacity="0.45" />
      <ellipse cx="40" cy="55" rx="6" ry="30" fill="none" stroke="#9A1F16" strokeWidth="0.9" strokeOpacity="0.32" />
      <path d="M17 44 Q40 49 63 44" fill="none" stroke="#9A1F16" strokeWidth="0.9" strokeOpacity="0.35" />
      <path d="M15 55 Q40 60 65 55" fill="none" stroke="#9A1F16" strokeWidth="0.9" strokeOpacity="0.35" />
      <path d="M18 66 Q40 71 62 66" fill="none" stroke="#9A1F16" strokeWidth="0.9" strokeOpacity="0.35" />
      {/* Bottom cap */}
      <rect x="29" y="83" width="22" height="5" rx="1.5" fill="#4A1712" stroke="#F2B33D" strokeWidth="1" />
      {/* Gold ring & red-gold tassel */}
      <line x1="40" y1="88" x2="40" y2="96" stroke="#F2B33D" strokeWidth="2" />
      <path d="M35 96 L45 96 L47 118 L43 116 L40 120 L37 116 L33 118 Z" fill="#F2B33D" />
      <line x1="40" y1="96" x2="40" y2="118" stroke="#C78214" strokeWidth="1" />
    </svg>
  );
}

/** 桜の一輪（飾り用SVG） */
export function SakuraFlower({
  cx,
  cy,
  r = 12,
  rotation = 0,
  fill = '#F9B9C1',
  center = '#E0402F',
  opacity = 1,
}: {
  cx: number;
  cy: number;
  r?: number;
  rotation?: number;
  fill?: string;
  center?: string;
  opacity?: number;
}) {
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rotation})`} opacity={opacity}>
      {[0, 72, 144, 216, 288].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <path
            d={`M0 0 C ${-r * 0.48} ${-r * 0.25}, ${-r * 0.56} ${-r * 0.92}, ${-r * 0.14} ${-r} L 0 ${-r * 0.8} L ${r * 0.14} ${-r} C ${r * 0.56} ${-r * 0.92}, ${r * 0.48} ${-r * 0.25}, 0 0 Z`}
            fill={fill}
          />
        </g>
      ))}
      <circle cx="0" cy="0" r={r * 0.22} fill={center} fillOpacity="0.82" />
      <circle cx={-r * 0.16} cy={-r * 0.26} r={r * 0.06} fill="#F2B33D" />
      <circle cx={r * 0.16} cy={-r * 0.24} r={r * 0.06} fill="#F2B33D" />
      <circle cx={r * 0.24} cy={r * 0.08} r={r * 0.06} fill="#F2B33D" />
      <circle cx={-r * 0.22} cy={r * 0.1} r={r * 0.06} fill="#F2B33D" />
    </g>
  );
}

/** 桜の枝スプレー（ヒーローやコーナー装飾用） */
export function SakuraBranch({
  className = '',
  flip = false,
  tone = 'bright',
}: {
  className?: string;
  flip?: boolean;
  tone?: 'bright' | 'soft';
}) {
  const petalA = tone === 'bright' ? '#FBBDC4' : '#F8C9CE';
  const petalB = tone === 'bright' ? '#FCE0E3' : '#FDE3E6';
  const petalC = tone === 'bright' ? '#F28E9A' : '#F4AEB6';
  const branchColor = tone === 'bright' ? '#4E241E' : '#8A564A';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 140"
      className={`pointer-events-none select-none ${flip ? '-scale-x-100' : ''} ${className}`}
    >
      <path
        d="M-8 10 Q48 28 98 54 T192 92"
        fill="none"
        stroke={branchColor}
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M52 32 Q72 64 60 104"
        fill="none"
        stroke={branchColor}
        strokeWidth="2.8"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M116 62 Q144 42 182 36"
        fill="none"
        stroke={branchColor}
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.65"
      />
      <SakuraFlower cx={24} cy={18} r={22} rotation={12} fill={petalA} />
      <SakuraFlower cx={64} cy={22} r={17} rotation={48} fill={petalB} />
      <SakuraFlower cx={44} cy={52} r={19} rotation={-18} fill={petalC} />
      <SakuraFlower cx={88} cy={50} r={21} rotation={24} fill={petalA} />
      <SakuraFlower cx={62} cy={88} r={16} rotation={62} fill={petalB} />
      <SakuraFlower cx={128} cy={62} r={18} rotation={-12} fill={petalC} />
      <SakuraFlower cx={162} cy={42} r={14} rotation={30} fill={petalB} />
      <SakuraFlower cx={176} cy={86} r={15} rotation={-30} fill={petalA} opacity={0.9} />
      <SakuraFlower cx={18} cy={76} r={13} rotation={20} fill={petalB} opacity={0.85} />
    </svg>
  );
}

/** 雲のあしらい（台湾・日本の伝統雲モチーフ） */
export function CloudMotif({
  className = '',
  color = '#E8C58E',
  opacity = 0.45,
}: {
  className?: string;
  color?: string;
  opacity?: number;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 42"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M10 34 C4 34 2 28 7 24 C10 22 14 23 17 24 C18 16 25 10 34 11 C39 12 43 15 45 19 C49 12 57 7 66 9 C75 11 81 18 82 26 C86 23 93 22 98 25 C103 28 103 34 97 34 Z"
        fill={color}
        fillOpacity={opacity}
      />
      <path
        d="M24 34 Q38 30 56 34 Q72 30 88 34"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity={Math.min(1, opacity + 0.18)}
      />
    </svg>
  );
}

/** ヒーロー下部の舞台の幕・屋台の湯気・春の花のシルエット */
export function HeroStageAndSteam() {
  const uid = useId().replace(/:/g, '');
  const curtainRightId = `curtainRight-${uid}`;
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 110"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full select-none sm:h-28"
    >
      <defs>
        <linearGradient id={curtainRightId} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8E1C15" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#4A110E" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      {/* Left pavilion roof / yatai silhouette + rising steam */}
      <path d="M-10 92 L120 92 L112 112 L-10 112 Z" fill="#2A0F0E" />
      <path d="M8 70 Q58 58 108 70 L118 76 L0 76 Z" fill="#5E1914" stroke="#F2B33D" strokeWidth="1" strokeOpacity="0.45" />
      <rect x="20" y="76" width="8" height="18" fill="#3B120F" />
      <rect x="88" y="76" width="8" height="18" fill="#3B120F" />
      {/* Gentle steam curls */}
      <g className="steam-curl">
        <path d="M44 62 C39 52 50 44 45 34" fill="none" stroke="#FFFBF7" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.42" />
        <path d="M62 60 C68 48 56 40 62 28" fill="none" stroke="#FDE8CE" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.34" />
        <path d="M78 63 C74 54 82 47 79 39" fill="none" stroke="#FFFBF7" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.28" />
      </g>

      {/* Right stage curtain drape silhouette */}
      <path d="M490 112 L490 66 Q545 48 610 56 L610 112 Z" fill={`url(#${curtainRightId})`} />
      <path d="M512 61 Q516 86 508 112" fill="none" stroke="#F2B33D" strokeWidth="1" strokeOpacity="0.38" />
      <path d="M542 54 Q550 82 544 112" fill="none" stroke="#F2B33D" strokeWidth="1" strokeOpacity="0.32" />
      <path d="M574 54 Q584 82 578 112" fill="none" stroke="#F2B33D" strokeWidth="1" strokeOpacity="0.32" />
      {/* Subtle tiny stage lights */}
      <circle cx="516" cy="60" r="3" fill="#F2B33D" />
      <circle cx="546" cy="54" r="3" fill="#FFE694" />
      <circle cx="576" cy="54" r="3" fill="#F2B33D" />

      {/* Warm cream curved wave into body */}
      <path
        d="M0 94 Q150 76 300 92 T600 88 L600 112 L0 112 Z"
        fill="#FFFBF7"
      />
      {/* Left & right cherry blossoms resting on wave edge */}
      <SakuraFlower cx={28} cy={88} r={14} rotation={12} fill="#F8B4BC" />
      <SakuraFlower cx={54} cy={94} r={11} rotation={-20} fill="#FDE0E3" />
      <SakuraFlower cx={86} cy={92} r={10} rotation={34} fill="#F38F9B" />
      <SakuraFlower cx={522} cy={92} r={10} rotation={15} fill="#F38F9B" />
      <SakuraFlower cx={548} cy={94} r={12} rotation={-14} fill="#FDE0E3" />
      <SakuraFlower cx={576} cy={86} r={15} rotation={24} fill="#F8B4BC" />
    </svg>
  );
}

/** 烏龍茶ワークショップ用 急須アイコン */
export function TeapotIcon({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M12.5 9.5C12.5 7.8 14 6.5 16 6.5C18 6.5 19.5 7.8 19.5 9.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="6" r="1.4" fill="currentColor" />
      <path
        d="M8 14.5C8 11.2 11.2 9.5 16 9.5C20.8 9.5 24 11.2 24 14.5C24 20.5 21 24.5 16 24.5C11 24.5 8 20.5 8 14.5Z"
        fill="currentColor"
      />
      <path
        d="M8.5 15.5C5.2 15.5 3.6 13.6 3.5 12"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M23.5 13C26.5 13 28 14.6 28 16.8C28 19.1 26.2 20.8 23 20.8"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M10.5 12.2H21.5" stroke="#FFFBF7" strokeWidth="1.2" strokeOpacity="0.65" />
    </svg>
  );
}

/** セクション間の控えめな桜シルエットと夕暮れ丘（こんな方へ下部） */
export function SpringHillHorizon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 90"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none block h-16 w-full select-none sm:h-20"
    >
      <defs>
        <linearGradient id="horizonHillBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4B799" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#E68F78" stopOpacity="0.16" />
        </linearGradient>
        <linearGradient id="horizonHillFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8E5B63" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#2F5D8A" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <path d="M0 58 Q130 28 290 54 T600 42 L600 90 L0 90 Z" fill="url(#horizonHillBack)" />
      <path d="M0 68 Q180 46 350 66 T600 56 L600 90 L0 90 Z" fill="url(#horizonHillFront)" />
      {/* Delicate distant festival lantern dots */}
      <circle cx="145" cy="54" r="3" fill="#F2B33D" fillOpacity="0.55" />
      <circle cx="170" cy="52" r="2.5" fill="#E0402F" fillOpacity="0.45" />
      <circle cx="445" cy="56" r="3" fill="#F2B33D" fillOpacity="0.5" />
      <circle cx="472" cy="59" r="2.5" fill="#E0402F" fillOpacity="0.42" />
      {/* Soft sakura accents on sides */}
      <SakuraFlower cx={34} cy={70} r={14} rotation={8} fill="#F7B7BF" opacity={0.85} />
      <SakuraFlower cx={64} cy={76} r={10} rotation={-22} fill="#FDE0E3" opacity={0.9} />
      <SakuraFlower cx={536} cy={76} r={11} rotation={18} fill="#FDE0E3" opacity={0.9} />
      <SakuraFlower cx={566} cy={68} r={14} rotation={-12} fill="#F7B7BF" opacity={0.85} />
    </svg>
  );
}

/** コーナーの小さな赤い飾り雲（フォームカード用） */
export function CornerRedCloud({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 28" className={`pointer-events-none select-none ${className}`}>
      <path
        d="M6 22 C2 22 2 16 7 15 C9 9 16 6 23 8 C28 3 38 3 43 9 C48 8 54 11 55 16 C60 16 62 22 57 22 Z"
        fill="#E0402F"
        fillOpacity="0.88"
      />
      <path
        d="M16 17 Q24 13 33 17 Q41 13 48 17"
        fill="none"
        stroke="#F2B33D"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.72"
      />
    </svg>
  );
}

/** 募集カード内の控えめな角切り枠用コーナーSVG */
export function CornerSakuraAccent({
  color = '#F5B4BA',
  className = '',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" className={`pointer-events-none select-none ${className}`}>
      <SakuraFlower cx={18} cy={18} r={14} rotation={12} fill={color} center="#FFFBF7" opacity={0.48} />
      <SakuraFlower cx={40} cy={14} r={8} rotation={-25} fill={color} center="#FFFBF7" opacity={0.34} />
      <SakuraFlower cx={14} cy={40} r={9} rotation={32} fill={color} center="#FFFBF7" opacity={0.34} />
    </svg>
  );
}

/** タイトル横の飾り線（金〜赤） */
export function OrnamentalSectionHeading({
  title,
  as = 'h2',
  className = '',
}: {
  title: string;
  as?: 'h2' | 'h3';
  className?: string;
}) {
  const Tag = as;
  return (
    <div className={`flex items-center justify-center gap-3 sm:gap-4 ${className}`}>
      <span
        aria-hidden="true"
        className="h-px flex-1 max-w-16 bg-gradient-to-r from-transparent via-[#C98617] to-[#A62217]"
      />
      <Tag className="font-serif text-xl font-bold tracking-wide text-[#2B1C18] sm:text-2xl whitespace-nowrap">
        {title}
      </Tag>
      <span
        aria-hidden="true"
        className="h-px flex-1 max-w-16 bg-gradient-to-l from-transparent via-[#C98617] to-[#A62217]"
      />
    </div>
  );
}
