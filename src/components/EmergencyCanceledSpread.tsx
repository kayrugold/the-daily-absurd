import { BookOpen, Film, Image as ImageIcon, Maximize2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ALL_SKETCH_SCRIPTS } from '../data/issueRegistry';
import { SketchId } from '../data/sketches';
import { ResilientImage, ResilientVideo } from './ResilientMedia';
import { ShareButton } from './ShareButton';

interface EmergencyCanceledSpreadProps {
  sketchId?: SketchId;
  isModalOpen: boolean;
  onOpenSketch: (id: SketchId, tab?: 'theater' | 'article') => void;
}

export function EmergencyCanceledSpread({
  sketchId = 'emergency-canceled',
  isModalOpen,
  onOpenSketch,
}: EmergencyCanceledSpreadProps) {
  const [showVideo, setShowVideo] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const script = ALL_SKETCH_SCRIPTS[sketchId];

  useEffect(() => {
    setShowVideo(false);
  }, [sketchId]);

  useEffect(() => {
    if (isModalOpen && videoRef.current) {
      videoRef.current.pause();
    }
  }, [isModalOpen]);

  if (!script) return null;

  return (
    <section
      className="mt-10"
      id="sunday-spread"
      aria-labelledby="sunday-spread-heading"
    >
      <div className="mb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="flex-1">
          <h2
            id="sunday-spread-heading"
            className="flex items-center gap-4 font-serif text-[26px] sm:text-[32px] font-black tracking-[-0.04em] uppercase after:content-[''] after:h-[3px] after:bg-[#251a20] after:flex-1"
          >
            Full-Page Cartoon Spread
          </h2>
          <p className="font-sans text-xs text-[#5c4a40] mt-1 mb-0">
            Uncropped Sunday ink edition — toggle to play the voiced animated cut with sound.
          </p>
        </div>
      </div>

      <article className="bg-[#251a20] border-[5px] border-[#251a20] shadow-[8px_9px_0_#24131c] overflow-hidden">
        {showVideo && script.videoUrl ? (
          <div className="relative aspect-video w-full bg-[#1a1417]">
            <ResilientVideo
              videoRef={videoRef}
              source={script.videoUrl}
              posterSource={script.imageUrl}
              alt={script.title}
              controls
              autoPlay
              loop={false}
              muted={false}
              playsInline
              className="w-full h-full object-contain"
              posterClassName="w-full h-full object-contain"
            />
          </div>
        ) : (
          <div className="relative aspect-[3/2] w-full bg-[#fff8e8] overflow-hidden">
            {script.imageUrl && (
              <ResilientImage
                source={script.imageUrl}
                alt={`The Daily Absurd: ${script.title}`}
                onClick={() => onOpenSketch(sketchId, 'article')}
                className="w-full h-full object-cover cursor-pointer"
              />
            )}
          </div>
        )}

        <div className="bg-[#251a20] text-[#fff8e6] px-4 py-4 sm:px-6 sm:py-5 border-t-[4px] border-[#251a20] flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div className="max-w-2xl">
            <div className="font-sans text-[11px] font-extrabold tracking-[0.12em] uppercase text-[#ffe28b]">
              {script.article.category} · Full Ink Spread{script.videoUrl ? ' + Voiced Cut' : ''}
            </div>
            <h3 className="font-serif text-[clamp(22px,3vw,32px)] font-black leading-[1.06] tracking-[-0.03em] text-[#fff8e6] mt-1">
              {script.title}
            </h3>
            <p className="font-sans text-xs sm:text-sm leading-snug mt-1.5 text-[#e6d7bd]">
              {script.article.deck}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {script.videoUrl && (
              <button
                type="button"
                onClick={() => setShowVideo((prev) => !prev)}
                className={`inline-flex items-center justify-center gap-1.5 border-2 px-3.5 py-2.5 font-sans text-xs font-black uppercase tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffe15f] ${
                  showVideo
                    ? 'border-[#ffe15f] bg-[#bf302e] text-white'
                    : 'border-[#f6e7cd]/80 bg-[#36282f] text-[#fff1d6] hover:bg-[#493740]'
                }`}
              >
                {showVideo ? (
                  <>
                    <ImageIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    Uncropped Print
                  </>
                ) : (
                  <>
                    <Film className="w-3.5 h-3.5" aria-hidden="true" />
                    Play Voiced Clip
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => onOpenSketch(sketchId, 'article')}
              className="inline-flex items-center justify-center gap-1.5 border-2 border-[#f6e7cd] bg-[#fff1d6] text-[#251a20] px-3.5 py-2.5 font-sans text-xs font-black uppercase tracking-[0.06em] hover:bg-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffe15f]"
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              Read Article
            </button>

            <button
              type="button"
              onClick={() => onOpenSketch(sketchId, 'theater')}
              className="inline-flex items-center justify-center gap-1.5 border-2 border-[#f6e7cd] bg-[#f6ba36] text-[#251a20] px-4 py-2.5 font-sans text-xs font-black uppercase tracking-[0.06em] shadow-[3px_3px_0_#0f0a0c] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffe15f]"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              Transcript
            </button>

            <ShareButton
              sketchId={sketchId}
              mode="article"
              variant="dark-bar"
            />
          </div>
        </div>
      </article>
    </section>
  );
}
