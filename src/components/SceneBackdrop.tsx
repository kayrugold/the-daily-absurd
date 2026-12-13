import type { CSSProperties } from 'react';
import type {
  BackgroundPattern,
  ProceduralScene,
  SceneMotif,
  SupportingCameo,
} from '../data/proceduralArt';

function patternStyle(pattern: BackgroundPattern, ink: string): CSSProperties {
  switch (pattern) {
    case 'crosshatch':
      return {
        backgroundImage: `repeating-linear-gradient(45deg, transparent 0 9px, ${ink}26 9px 10px), repeating-linear-gradient(-45deg, transparent 0 9px, ${ink}1f 9px 10px)`,
      };
    case 'halftone':
      return {
        backgroundImage: `radial-gradient(${ink}33 1.2px, transparent 1.4px)`,
        backgroundSize: '11px 11px',
      };
    case 'sunburst':
      return {
        backgroundImage: `repeating-conic-gradient(from 0deg at 50% 42%, ${ink}1f 0deg 7deg, transparent 7deg 14deg)`,
      };
    case 'stripes':
      return {
        backgroundImage: `repeating-linear-gradient(90deg, ${ink}1f 0 2px, transparent 2px 15px)`,
      };
    case 'waves':
      return {
        backgroundImage: `repeating-radial-gradient(circle at 50% 115%, transparent 0 19px, ${ink}20 19px 20px)`,
      };
    case 'blueprint':
      return {
        backgroundImage: `linear-gradient(${ink}1f 1px, transparent 1px), linear-gradient(90deg, ${ink}1f 1px, transparent 1px)`,
        backgroundSize: '24px 24px',
      };
    case 'confetti':
    default:
      return {
        backgroundImage: `radial-gradient(${ink}30 2px, transparent 2.4px), radial-gradient(${ink}22 1.5px, transparent 2px)`,
        backgroundSize: '26px 26px, 17px 17px',
        backgroundPosition: '0 0, 9px 11px',
      };
  }
}

function MotifArt({ motif, ink, accent }: { motif: SceneMotif; ink: string; accent: string }) {
  const stroke = ink;
  switch (motif) {
    case 'radar-sweep':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
          <circle cx="100" cy="100" r="78" fill="none" stroke={stroke} strokeWidth="4" />
          <circle cx="100" cy="100" r="50" fill="none" stroke={stroke} strokeWidth="3" />
          <circle cx="100" cy="100" r="22" fill="none" stroke={stroke} strokeWidth="3" />
          <line x1="100" y1="100" x2="156" y2="52" stroke={accent} strokeWidth="5" strokeLinecap="round" />
          <circle cx="140" cy="122" r="5" fill={accent} />
        </svg>
      );
    case 'paper-stack':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
          <rect x="42" y="120" width="120" height="18" rx="3" fill="none" stroke={stroke} strokeWidth="4" />
          <rect x="52" y="96" width="112" height="18" rx="3" fill="none" stroke={stroke} strokeWidth="4" />
          <rect x="36" y="72" width="128" height="18" rx="3" fill="none" stroke={stroke} strokeWidth="4" />
          <line x1="58" y1="81" x2="128" y2="81" stroke={accent} strokeWidth="4" />
          <line x1="64" y1="105" x2="140" y2="105" stroke={accent} strokeWidth="4" />
        </svg>
      );
    case 'hanging-clock':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
          <line x1="100" y1="8" x2="100" y2="44" stroke={stroke} strokeWidth="5" />
          <circle cx="100" cy="102" r="58" fill="none" stroke={stroke} strokeWidth="5" />
          <line x1="100" y1="102" x2="100" y2="66" stroke={accent} strokeWidth="5" strokeLinecap="round" />
          <line x1="100" y1="102" x2="132" y2="118" stroke={stroke} strokeWidth="5" strokeLinecap="round" />
          <circle cx="100" cy="102" r="6" fill={stroke} />
        </svg>
      );
    case 'globe':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
          <circle cx="100" cy="100" r="64" fill="none" stroke={stroke} strokeWidth="5" />
          <ellipse cx="100" cy="100" rx="28" ry="64" fill="none" stroke={stroke} strokeWidth="3" />
          <line x1="36" y1="100" x2="164" y2="100" stroke={stroke} strokeWidth="3" />
          <path d="M56 68 Q100 92 144 68" fill="none" stroke={accent} strokeWidth="4" />
          <path d="M56 132 Q100 108 144 132" fill="none" stroke={accent} strokeWidth="4" />
        </svg>
      );
    case 'podium':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
          <path d="M62 72 L138 72 L122 164 L78 164 Z" fill="none" stroke={stroke} strokeWidth="5" />
          <rect x="54" y="64" width="92" height="14" rx="3" fill={accent} />
          <line x1="82" y1="110" x2="118" y2="110" stroke={stroke} strokeWidth="4" />
          <line x1="86" y1="128" x2="114" y2="128" stroke={stroke} strokeWidth="4" />
        </svg>
      );
    case 'arch':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
          <path d="M34 176 L34 98 Q100 18 166 98 L166 176" fill="none" stroke={stroke} strokeWidth="6" />
          <path d="M62 176 L62 104 Q100 56 138 104 L138 176" fill="none" stroke={accent} strokeWidth="4" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
          <circle cx="104" cy="98" r="58" fill={accent} opacity="0.5" />
          <circle cx="126" cy="82" r="50" fill="#f4ebd9" opacity="0.9" />
          <circle cx="52" cy="46" r="4" fill={stroke} />
          <circle cx="152" cy="48" r="3" fill={stroke} />
          <circle cx="166" cy="122" r="4" fill={stroke} />
          <path d="M44 128 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z" fill={stroke} />
        </svg>
      );
    case 'steam':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
          <path d="M62 182 Q46 142 72 120 Q96 100 78 66" fill="none" stroke={stroke} strokeWidth="5" strokeLinecap="round" />
          <path d="M104 182 Q88 136 116 112 Q142 92 122 54" fill="none" stroke={accent} strokeWidth="5" strokeLinecap="round" />
          <path d="M144 182 Q132 148 150 124 Q168 100 154 78" fill="none" stroke={stroke} strokeWidth="4" strokeLinecap="round" />
          <path d="M54 182 L150 182" stroke={stroke} strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'confetti':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
          <rect x="38" y="42" width="12" height="12" fill={accent} transform="rotate(16 44 48)" />
          <rect x="146" y="64" width="10" height="10" fill={stroke} transform="rotate(-22 151 69)" />
          <circle cx="104" cy="38" r="5" fill={stroke} />
          <circle cx="64" cy="118" r="6" fill={accent} />
          <rect x="128" y="136" width="12" height="12" fill={stroke} transform="rotate(30 134 142)" />
          <circle cx="162" cy="112" r="4" fill={accent} />
        </svg>
      );
    case 'ledger':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
          <path d="M34 70 L100 86 L166 70 L166 154 L100 170 L34 154 Z" fill="none" stroke={stroke} strokeWidth="5" />
          <line x1="100" y1="86" x2="100" y2="170" stroke={stroke} strokeWidth="4" />
          <line x1="52" y1="102" x2="86" y2="110" stroke={accent} strokeWidth="4" />
          <line x1="52" y1="120" x2="86" y2="128" stroke={accent} strokeWidth="4" />
          <line x1="114" y1="110" x2="148" y2="102" stroke={accent} strokeWidth="4" />
          <line x1="114" y1="128" x2="148" y2="120" stroke={accent} strokeWidth="4" />
        </svg>
      );
    case 'lamp':
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
          <rect x="94" y="70" width="12" height="100" fill={stroke} />
          <path d="M56 70 L144 70 L120 28 L80 28 Z" fill="none" stroke={stroke} strokeWidth="5" />
          <ellipse cx="100" cy="172" rx="42" ry="9" fill={stroke} />
          <circle cx="100" cy="62" r="10" fill={accent} />
        </svg>
      );
    case 'waves':
    default:
      return (
        <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
          <path d="M8 120 Q34 96 60 120 T112 120 T164 120 T216 120" fill="none" stroke={stroke} strokeWidth="5" />
          <path d="M8 148 Q34 124 60 148 T112 148 T164 148 T216 148" fill="none" stroke={accent} strokeWidth="4" />
          <path d="M8 176 Q34 152 60 176 T112 176 T164 176 T216 176" fill="none" stroke={stroke} strokeWidth="4" />
        </svg>
      );
  }
}

function CameoArt({ cameo, ink, accent }: { cameo: SupportingCameo; ink: string; accent: string }) {
  if (cameo === 'none') return null;
  if (cameo === 'pigeon') {
    return (
      <svg viewBox="0 0 80 80" className="w-14 h-14" aria-hidden="true">
        <ellipse cx="38" cy="46" rx="22" ry="16" fill={ink} />
        <circle cx="54" cy="30" r="11" fill={ink} />
        <path d="M65 30 L74 34 L65 36 Z" fill={accent} />
        <circle cx="58" cy="28" r="2" fill="#f4ebd9" />
        <path d="M20 50 L10 58 L22 58 Z" fill={ink} />
        <line x1="36" y1="60" x2="34" y2="72" stroke={ink} strokeWidth="4" />
        <line x1="46" y1="60" x2="48" y2="72" stroke={ink} strokeWidth="4" />
      </svg>
    );
  }
  if (cameo === 'cat') {
    return (
      <svg viewBox="0 0 80 80" className="w-16 h-16" aria-hidden="true">
        <ellipse cx="40" cy="52" rx="22" ry="18" fill={ink} />
        <circle cx="40" cy="28" r="14" fill={ink} />
        <path d="M28 20 L26 8 L38 16 Z" fill={ink} />
        <path d="M52 20 L54 8 L42 16 Z" fill={ink} />
        <circle cx="35" cy="27" r="2" fill={accent} />
        <circle cx="45" cy="27" r="2" fill={accent} />
        <path d="M60 54 Q72 44 68 34" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }
  const hat =
    cameo === 'duke' ? (
      <path d="M22 16 L58 16 L54 8 L26 8 Z" fill={accent} />
    ) : cameo === 'chef' ? (
      <rect x="24" y="4" width="32" height="14" rx="6" fill={accent} />
    ) : cameo === 'guard' ? (
      <path d="M20 18 Q40 2 60 18 Z" fill={accent} />
    ) : null;
  return (
    <svg viewBox="0 0 80 80" className="w-14 h-14" aria-hidden="true">
      {hat}
      <circle cx="40" cy="26" r="12" fill={ink} />
      <path d="M22 70 L26 42 Q40 34 54 42 L58 70 Z" fill={ink} />
      <circle cx="36" cy="25" r="1.8" fill="#f4ebd9" />
      <circle cx="44" cy="25" r="1.8" fill="#f4ebd9" />
      {cameo === 'reporter' && (
        <g>
          <rect x="54" y="44" width="16" height="10" rx="2" fill={accent} />
          <rect x="60" y="48" width="8" height="6" fill={ink} />
        </g>
      )}
      {cameo === 'mouse-lawyer' && (
        <g>
          <circle cx="24" cy="18" r="7" fill={ink} />
          <circle cx="56" cy="18" r="7" fill={ink} />
          <rect x="30" y="52" width="20" height="12" fill={accent} />
        </g>
      )}
      {cameo === 'intern' && <rect x="28" y="46" width="24" height="6" fill={accent} />}
    </svg>
  );
}

interface SceneBackdropProps {
  scene: ProceduralScene;
  variant?: 'stage' | 'light';
  showMotif?: boolean;
  showCameo?: boolean;
  className?: string;
}

export function SceneBackdrop({
  scene,
  variant = 'stage',
  showMotif = true,
  showCameo = true,
  className = '',
}: SceneBackdropProps) {
  const { palette } = scene;
  const isStage = variant === 'stage';
  const background = isStage
    ? `radial-gradient(circle at 50% 18%, ${palette.sky[0]}, ${palette.sky[1]} 64%, ${palette.sky[2]})`
    : `radial-gradient(circle at 50% 12%, ${palette.paper}, ${palette.tint} 72%, ${palette.paper})`;
  const motifPosition =
    scene.composition === 'grim-left'
      ? 'right-[4%] top-[14%]'
      : scene.composition === 'beam-left'
        ? 'left-[4%] top-[14%]'
        : 'left-1/2 -translate-x-1/2 top-[10%]';
  const cameoPosition =
    scene.composition === 'grim-left'
      ? 'right-[6%] bottom-[7%]'
      : scene.composition === 'beam-left'
        ? 'left-[6%] bottom-[7%]'
        : scene.composition === 'spotlight'
          ? 'right-[10%] bottom-[8%]'
          : 'left-[7%] bottom-[7%]';

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      <div className="absolute inset-0" style={{ background }} />
      <div className="absolute inset-0 opacity-70" style={patternStyle(scene.pattern, palette.ink)} />
      {showMotif && (
        <div
          className={`absolute ${motifPosition} w-[30%] max-w-[280px] min-w-[150px] opacity-[0.18]`}
          style={{ color: palette.ink }}
        >
          <MotifArt motif={scene.motif} ink={palette.ink} accent={palette.accent} />
        </div>
      )}
      {showCameo && (
        <div className={`absolute ${cameoPosition} opacity-35`} style={{ color: palette.ink }}>
          <CameoArt cameo={scene.cameo} ink={palette.ink} accent={palette.accent} />
        </div>
      )}
      {isStage && (
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at 50% 42%, transparent 0%, ${palette.sky[2]}55 72%, ${palette.sky[2]}bb 100%)`,
          }}
        />
      )}
    </div>
  );
}
