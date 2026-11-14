import { useEffect, useState } from 'react';
import { resolveMediaSources } from '../utils/githubMedia';

interface ResilientImageProps {
  source: string;
  alt: string;
  className?: string;
  onClick?: () => void;
}

export function ResilientImage({
  source,
  alt,
  className = '',
  onClick,
}: ResilientImageProps) {
  const sources = resolveMediaSources(source);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex(0);
  }, [source]);

  const currentSrc = sources[index] ?? sources[sources.length - 1];

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onClick={onClick}
      onError={() => {
        setIndex((prev) => (prev < sources.length - 1 ? prev + 1 : prev));
      }}
      className={className}
    />
  );
}

interface ResilientVideoProps {
  source: string;
  posterSource?: string;
  alt: string;
  videoRef?: React.RefObject<HTMLVideoElement | null>;
  className?: string;
  posterClassName?: string;
  controls?: boolean;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  playsInline?: boolean;
  onClick?: () => void;
}

export function ResilientVideo({
  source,
  posterSource,
  alt,
  videoRef,
  className = 'w-full h-full object-cover',
  posterClassName = 'w-full h-full object-cover',
  controls = false,
  autoPlay = true,
  loop = true,
  muted = true,
  playsInline = true,
  onClick,
}: ResilientVideoProps) {
  const videoSources = resolveMediaSources(source);
  const [videoIdx, setVideoIdx] = useState(0);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    setVideoIdx(0);
    setVideoReady(false);
  }, [source]);

  const currentVideoSrc = videoSources[videoIdx] ?? videoSources[videoSources.length - 1];

  return (
    <div className="relative w-full h-full bg-[#f4ebd9]">
      {/* Base still artwork stays visible until video frames decode—prevents black box */}
      {posterSource && (
        <ResilientImage
          source={posterSource}
          alt={alt}
          className={`absolute inset-0 ${posterClassName}`}
        />
      )}

      <video
        ref={videoRef}
        key={currentVideoSrc}
        src={currentVideoSrc}
        controls={controls}
        autoPlay={autoPlay}
        loop={loop}
        muted={muted}
        playsInline={playsInline}
        onClick={onClick}
        onLoadedData={() => setVideoReady(true)}
        onPlaying={() => setVideoReady(true)}
        onCanPlay={() => setVideoReady(true)}
        onError={() => {
          setVideoReady(false);
          setVideoIdx((prev) => (prev < videoSources.length - 1 ? prev + 1 : prev));
        }}
        className={`relative z-10 transition-opacity duration-300 ${
          controls || videoReady ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        aria-label={alt}
      />
    </div>
  );
}
