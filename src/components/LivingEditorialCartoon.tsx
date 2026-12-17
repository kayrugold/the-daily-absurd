import { Film, Maximize2, Play, Sparkles, Volume2, VolumeX, Radar, Briefcase, Phone, Plane, StickyNote, Tv, CircleDot, ToggleLeft, Clipboard, Vote, Cake, Users } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { IssueConfig, SketchScript } from '../data/sketches';
import { getProceduralScene, shouldUseProceduralArt } from '../data/proceduralScenes';
import { playComicSfx } from '../utils/comicSfx';
import { ResilientImage, ResilientVideo } from './ResilientMedia';
import { SceneBackdrop } from './SceneBackdrop';

interface LivingEditorialCartoonProps {
  issue: IssueConfig;
  script: SketchScript;
  isModalOpen: boolean;
  proceduralPreview?: boolean;
  onOpenTheater: () => void;
}

export function LivingEditorialCartoon({
  issue,
  script,
  isModalOpen,
  proceduralPreview = false,
  onOpenTheater,
}: LivingEditorialCartoonProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isLivingMotionActive, setIsLivingMotionActive] = useState(true);
  const [activeLineIdx, setActiveLineIdx] = useState(0);

  const hasVideo = Boolean(script.videoUrl);
  const hasImage = Boolean(script.imageUrl);
  const coverTitle = script.title || issue.shortLabel;
  const scene =
    !hasVideo && !hasImage && shouldUseProceduralArt(issue.id, proceduralPreview)
      ? getProceduralScene(script.id)
      : null;
  const PropIcon = ({ radar: Radar, suitcase: Briefcase, phone: Phone, airplane: Plane, postit: StickyNote, 'tv-globe': Tv, button: CircleDot, switch: ToggleLeft, clipboard: Clipboard, ballot: Vote, cake: Cake, committee: Users } as Record<string, typeof Clipboard>)[script.propType ?? 'clipboard'] ?? Clipboard;
  const palette = scene?.palette;
  const grimPose = scene?.grimPose ?? 'upright';
  const beamPose = scene?.beamPose ?? 'upright';
  const poseTransforms: Record<string, string> = {
    upright: 'translateY(0) rotate(0deg)',
    lean: 'translateX(6px) rotate(2deg)',
    gesture: 'translateX(10px) rotate(-2deg)',
    hunch: 'translateY(8px) scaleY(0.97)',
    'arms-crossed': 'scaleX(0.98)',
    startled: 'translateY(-8px) scale(1.03)',
  };

  // Auto-pause video when theater modal is open
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isModalOpen) {
      video.pause();
    } else {
      void video.play().catch(() => {});
    }
  }, [isModalOpen]);

  // Cycle animated speech bubbles for procedural stage cartoons
  useEffect(() => {
    if (!hasVideo && script.lines && script.lines.length > 0) {
      const interval = setInterval(() => {
        setActiveLineIdx((prev) => (prev + 1) % script.lines.length);
      }, 4500);
      return () => clearInterval(interval);
    }
  }, [hasVideo, script.lines]);

  const handleToggleSound = () => {
    const video = videoRef.current;
    if (video) {
      const next = !isMuted;
      video.muted = next;
      setIsMuted(next);
      if (!next) void video.play().catch(() => {});
    } else {
      setIsMuted(!isMuted);
      playComicSfx('ding');
    }
  };

  const currentLine = script.lines?.[activeLineIdx] || script.lines?.[0];

  return (
    <article className="bg-[#251a20] border-[5px] border-[#251a20] shadow-[8px_9px_0_#24131c] overflow-hidden">
      {/* Cartoon Stage Frame */}
      <div
        className={`relative w-full bg-[#f4ebd9] overflow-hidden select-none ${
          hasVideo || hasImage
            ? 'aspect-video group'
            : 'min-h-[380px] sm:min-h-[440px] md:min-h-[480px] flex flex-col justify-between'
        }`}
      >
        {hasVideo && script.videoUrl ? (
          /* Render full animated MP4 cartoon */
          <ResilientVideo
            videoRef={videoRef}
            source={script.videoUrl}
            posterSource={script.imageUrl}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            onClick={onOpenTheater}
            className="w-full h-full object-cover cursor-pointer"
            posterClassName="w-full h-full object-cover"
            alt={`Animated ink cartoon: ${coverTitle}`}
          />
        ) : hasImage && script.imageUrl ? (
          /* Render image with optional Living Ken-Burns camera glide */
          <div
            onClick={onOpenTheater}
            className="w-full h-full relative overflow-hidden cursor-pointer bg-[#f4ebd9]"
          >
            <ResilientImage
              source={script.imageUrl}
              alt={`Editorial ink cartoon: ${coverTitle}`}
              className={`w-full h-full object-cover transition-transform duration-[8000ms] ease-in-out ${
                isLivingMotionActive ? 'scale-110 translate-x-1.5 -translate-y-1' : 'scale-100'
              }`}
            />
            {/* Subtle newsprint film grain texture overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-radial from-transparent via-[#251a20]/5 to-[#251a20]/25 pointer-events-none"
            />
            {/* Animated speech bubble overlay during Living Motion */}
            {isLivingMotionActive && currentLine && (
              <div className="absolute bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md bg-[#fffdf7] border-3 border-[#251a20] p-3 shadow-[4px_4px_0_#24131c] animate-fadeIn">
                <span className="font-sans text-[10px] font-black uppercase tracking-wider text-[#bf302e]">
                  {currentLine.speaker}:
                </span>
                <p className="font-serif text-xs sm:text-sm font-bold text-[#251a20] mt-0.5 leading-snug">
                  “{currentLine.text}”
                </p>
              </div>
            )}
          </div>
        ) : (
          /* Rich Procedural SVG Animated Cartoon Stage for issues without prerendered video */
          <div
            onClick={onOpenTheater}
            className="w-full h-full flex-1 relative bg-[#f4ebd9] cursor-pointer flex flex-col justify-between p-4 sm:p-6 overflow-hidden"
            style={palette ? { backgroundColor: palette.paper } : undefined}
          >
            {scene ? (
              <SceneBackdrop scene={scene} variant="light" />
            ) : (
              <svg
                className="absolute inset-0 w-full h-full opacity-15 pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <pattern id="hatch" width="12" height="12" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                    <line x1="0" y1="0" x2="0" y2="12" stroke="#251a20" strokeWidth="1.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#hatch)" />
              </svg>
            )}

            {/* Stage Curtains Header — Clean Marquee with zero overlapping sticker */}
            <div className="relative z-10 flex flex-wrap justify-between items-center gap-2 text-[10px] sm:text-xs font-sans font-black uppercase tracking-widest text-[#251a20] border-b-2 border-[#251a20] pb-2.5 mb-4">
              <span
                className="text-white px-2.5 py-1 border border-[#251a20] shadow-[2px_2px_0_#24131c]"
                style={palette ? { backgroundColor: palette.accent } : { backgroundColor: '#bf302e' }}
              >
                ★ THE ROYAL COUNCIL THEATER ★
              </span>
              <span
                className="font-serif italic text-xs sm:text-sm font-bold min-w-0 max-w-full break-words whitespace-normal sm:max-w-md"
                style={palette ? { color: palette.accentAlt } : { color: '#bf302e' }}
              >
                Act I: {script.stageBanner || 'Departmental Inquiries'}
              </span>
            </div>

            {/* Central Animated Caricatures Scene with ample breathing room */}
            <div className="relative z-10 my-auto grid grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)_minmax(0,1fr)] items-center gap-1 sm:gap-3 max-w-4xl mx-auto w-full px-0 sm:px-2 py-3">
              {/* Minister Grim (Caricature with twitching mustache & stern brows) */}
              <div
                className="flex min-w-0 flex-col items-center transition-transform duration-300"
                style={scene ? { transform: poseTransforms[grimPose] } : undefined}
              >
                <svg
                  viewBox="0 0 160 200"
                  className="w-20 sm:w-28 md:w-36 max-w-full h-auto drop-shadow-[3px_3px_0_#24131c]"
                >
                  {/* Top Hat */}
                  <rect x="42" y="10" width="76" height="58" fill={palette?.ink ?? '#251a20'} />
                  <rect x="30" y="64" width="100" height="9" fill={palette?.ink ?? '#251a20'} rx="3" />
                  <rect x="42" y="52" width="76" height="8" fill={palette?.accent ?? '#bf302e'} />
                  {/* Head */}
                  <ellipse cx="80" cy="100" rx="36" ry="42" fill="#fff1d6" stroke={palette?.ink ?? '#251a20'} strokeWidth="4" />
                  {/* Stern Eyebrows with CSS animation */}
                  <path
                    d="M 52 82 Q 68 88 78 86"
                    stroke={palette?.ink ?? '#251a20'}
                    strokeWidth="5"
                    strokeLinecap="round"
                    className="animate-pulse"
                  />
                  <path
                    d="M 108 82 Q 92 88 82 86"
                    stroke={palette?.ink ?? '#251a20'}
                    strokeWidth="5"
                    strokeLinecap="round"
                    className="animate-pulse"
                  />
                  {/* Eyes that blink */}
                  <circle cx="64" cy="94" r="5" fill={palette?.ink ?? '#251a20'} />
                  <circle cx="96" cy="94" r="5" fill={palette?.ink ?? '#251a20'} />
                  {/* Monocle on right eye */}
                  <circle cx="96" cy="94" r="12" fill="none" stroke={palette?.accentAlt ?? '#f6ba36'} strokeWidth="3" />
                  <line x1="108" y1="94" x2="132" y2="130" stroke={palette?.accentAlt ?? '#f6ba36'} strokeWidth="2" strokeDasharray="2 2" />
                  {/* Nose */}
                  <path d="M 80 92 L 85 110 L 76 112" fill="none" stroke={palette?.ink ?? '#251a20'} strokeWidth="4" strokeLinecap="round" />
                  {/* Giant Twitching Mustache */}
                  <path
                    d="M 50 120 Q 80 114 80 124 Q 80 114 110 120 Q 80 134 50 120 Z"
                    fill={palette?.ink ?? '#251a20'}
                    className="origin-center transition-transform hover:rotate-3"
                  />
                  {/* Victorian Suit Collar */}
                  <path d="M 40 142 L 80 185 L 120 142 Z" fill={palette?.body.grim ?? '#253c5b'} stroke={palette?.ink ?? '#251a20'} strokeWidth="4" />
                  <polygon points="76,145 84,145 80,180" fill={palette?.accent ?? '#bf302e'} />
                </svg>
                {/* Clear, highly readable bold name badge */}
                <span className="font-sans text-[11px] sm:text-xs font-black uppercase tracking-wider text-[#fff8e6] bg-[#251a20] px-1 sm:px-3 py-1 border-2 border-[#251a20] mt-2.5 shadow-[2px_2px_0_#000] select-none max-w-full text-center whitespace-normal break-words">
                  Minister Grim
                </span>
              </div>

              {/* Center Prop Podium */}
              <div className="flex min-w-0 flex-col items-center px-0 sm:px-2">
                <div
                  className="w-14 sm:w-20 max-w-full aspect-square rounded-full border-3 sm:border-4 border-[#251a20] flex items-center justify-center shadow-[3px_3px_0_#24131c] animate-bounce"
                  style={{ backgroundColor: palette?.accent ?? '#f6ba36' }}
                >
                  <PropIcon className="w-7 sm:w-10 h-7 sm:h-10" style={{ color: palette?.ink ?? '#bf302e' }} />
                </div>
                <div
                  className="font-sans text-[clamp(7px,2vw,11px)] font-black uppercase tracking-normal text-[#fff8e6] px-1 sm:px-2.5 py-0.5 mt-2 border border-[#251a20] shadow-[2px_2px_0_#000] max-w-full text-center whitespace-normal break-words"
                  style={{ backgroundColor: palette?.accentAlt ?? '#bf302e' }}
                >
                  {scene?.propLabel ?? script.propType?.toUpperCase() ?? 'EVIDENCE'}
                </div>
              </div>

              {/* Director Beam (Excitable Caricature with waving arms & open grin) */}
              <div
                className="flex min-w-0 flex-col items-center transition-transform duration-300"
                style={scene ? { transform: poseTransforms[beamPose] } : undefined}
              >
                <svg
                  viewBox="0 0 160 200"
                  className="w-20 sm:w-28 md:w-36 max-w-full h-auto drop-shadow-[3px_3px_0_#24131c]"
                >
                  {/* Bowler Hat tilted */}
                  <ellipse cx="80" cy="50" rx="36" ry="24" fill={palette?.accentAlt ?? '#bf302e'} />
                  <ellipse cx="80" cy="62" rx="48" ry="8" fill={palette?.ink ?? '#251a20'} />
                  {/* Round Face */}
                  <ellipse cx="80" cy="104" rx="38" ry="38" fill="#fff1d6" stroke={palette?.ink ?? '#251a20'} strokeWidth="4" />
                  {/* Arched Surprised Eyebrows */}
                  <path d="M 52 82 Q 64 74 74 80" stroke={palette?.ink ?? '#251a20'} strokeWidth="4" strokeLinecap="round" />
                  <path d="M 108 82 Q 96 74 86 80" stroke={palette?.ink ?? '#251a20'} strokeWidth="4" strokeLinecap="round" />
                  {/* Big Wide Eyes */}
                  <ellipse cx="64" cy="94" rx="7" ry="9" fill="#fff" stroke={palette?.ink ?? '#251a20'} strokeWidth="3" />
                  <circle cx="64" cy="94" r="4" fill={palette?.ink ?? '#251a20'} />
                  <ellipse cx="96" cy="94" rx="7" ry="9" fill="#fff" stroke={palette?.ink ?? '#251a20'} strokeWidth="3" />
                  <circle cx="96" cy="94" r="4" fill={palette?.ink ?? '#251a20'} />
                  {/* Rosy Cheeks */}
                  <ellipse cx="50" cy="112" rx="6" ry="4" fill={palette?.accent ?? '#bf302e'} opacity="0.3" />
                  <ellipse cx="110" cy="112" rx="6" ry="4" fill={palette?.accent ?? '#bf302e'} opacity="0.3" />
                  {/* Nose */}
                  <ellipse cx="80" cy="104" rx="6" ry="7" fill={palette?.accent ?? '#f6ba36'} stroke={palette?.ink ?? '#251a20'} strokeWidth="3" />
                  {/* Wide Smirk / Laughing Mouth */}
                  <path
                    d="M 58 122 Q 80 144 102 122 Z"
                    fill={palette?.accent ?? '#bf302e'}
                    stroke={palette?.ink ?? '#251a20'}
                    strokeWidth="3"
                  />
                  <rect x="70" y="122" width="20" height="5" fill="#fff" />
                  {/* Suit and polka dot bowtie */}
                  <path d="M 42 142 L 80 185 L 118 142 Z" fill={palette?.body.beam ?? '#e6cda5'} stroke={palette?.ink ?? '#251a20'} strokeWidth="4" />
                  <polygon points="68,142 80,150 68,158" fill={palette?.accent ?? '#bf302e'} />
                  <polygon points="92,142 80,150 92,158" fill={palette?.accent ?? '#bf302e'} />
                  <circle cx="80" cy="150" r="4" fill={palette?.ink ?? '#251a20'} />
                </svg>
                {/* Clear, highly readable bold name badge */}
                <span className="font-sans text-[11px] sm:text-xs font-black uppercase tracking-wider text-[#fff8e6] bg-[#251a20] px-1 sm:px-3 py-1 border-2 border-[#251a20] mt-2.5 shadow-[2px_2px_0_#000] select-none max-w-full text-center whitespace-normal break-words">
                  Director Beam
                </span>
              </div>
            </div>

            {/* Bottom Animated Dialogue Balloon with solid contrast and no overflow */}
            <div className="relative z-10 bg-[#fffdf7] border-3 border-[#251a20] p-3 sm:p-4 shadow-[4px_4px_0_#24131c] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 mt-auto animate-fadeIn">
              <div className="flex-1">
                <span className="font-sans text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-[#bf302e]">
                  {currentLine?.speaker || 'MINISTER GRIM'}:
                </span>
                <p className="font-serif text-xs sm:text-sm font-bold text-[#251a20] mt-0.5 leading-snug">
                  “{currentLine?.text || 'Case closed! Cash rules the law and buttons rule the sky.'}”
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-sans font-black uppercase tracking-wider bg-[#251a20] text-[#ffe15f] px-3 py-1.5 shrink-0 hover:bg-[#bf302e] hover:text-white transition-colors">
                <Play className="w-3 h-3 fill-current" />
                Watch in Theater
              </span>
            </div>
          </div>
        )}

        {/* Vintage Top Corner Badge ONLY when video or image is present, to prevent overlapping the stage */}
        {(hasVideo || hasImage) && (
          <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 bg-[#fff1d6] px-3 py-1 -rotate-2 border-2 border-[#251a20] font-sans text-[10px] sm:text-[11px] font-black tracking-[0.08em] text-[#251a20] shadow-[2px_2px_0_#24131c]">
            {hasVideo ? '★ FEATURED ANIMATED CARTOON ★' : '★ LIVING EDITORIAL MOTION CUT ★'}
          </div>
        )}
      </div>

      {/* Solid Broadsheet Footer Below the Video/Art Frame */}
      <div className="bg-[#251a20] text-[#fff8e6] px-4 py-4 sm:px-6 sm:py-5 border-t-[4px] border-[#251a20] flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="max-w-2xl">
          <div className="font-sans text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#ffe28b]">
            {issue.coverTag}
          </div>
          <h2 className="font-serif text-[clamp(22px,3vw,34px)] font-black leading-[1.04] tracking-[-0.03em] text-[#fff8e6] mt-1">
            {coverTitle}
          </h2>
          <p className="font-sans text-xs sm:text-sm leading-snug mt-1.5 text-[#e6d7bd]">
            {issue.coverCaption}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {hasVideo ? (
            <button
              type="button"
              onClick={handleToggleSound}
              aria-pressed={!isMuted}
              className={`inline-flex items-center justify-center gap-1.5 border-2 px-3.5 py-2.5 font-sans text-xs font-black uppercase tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffe15f] ${
                isMuted
                  ? 'border-[#f6e7cd]/70 bg-[#36282f] text-[#fff1d6] hover:bg-[#493740]'
                  : 'border-[#ffe15f] bg-[#bf302e] text-white'
              }`}
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                  Sound Off
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Sound On
                </>
              )}
            </button>
          ) : hasImage ? (
            <button
              type="button"
              onClick={() => {
                playComicSfx('ding');
                setIsLivingMotionActive(!isLivingMotionActive);
              }}
              className="inline-flex items-center justify-center gap-1.5 border-2 border-[#ffe15f] bg-[#bf302e] text-white px-3.5 py-2.5 font-sans text-xs font-black uppercase tracking-[0.06em] hover:bg-[#d63b39] transition-colors"
            >
              <Film className="w-3.5 h-3.5" />
              {isLivingMotionActive ? 'Living Motion Active' : 'Enable Living Cut'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                playComicSfx('clunk');
                setActiveLineIdx((prev) => (prev + 1) % (script.lines?.length || 1));
              }}
              className="inline-flex items-center justify-center gap-1.5 border-2 border-[#ffe15f] bg-[#bf302e] text-white px-3.5 py-2.5 font-sans text-xs font-black uppercase tracking-[0.06em] hover:bg-[#d63b39] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Next Dialogue Beat
            </button>
          )}

          <button
            type="button"
            onClick={onOpenTheater}
            className="inline-flex items-center justify-center gap-1.5 bg-[#f6ba36] text-[#251a20] border-2 border-[#251a20] px-4 py-2.5 font-sans text-xs font-black uppercase tracking-[0.06em] hover:bg-[#ffe15f] transition-colors whitespace-nowrap shadow-[2px_2px_0_#000]"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            Watch in Theater
          </button>
        </div>
      </div>
    </article>
  );
}
