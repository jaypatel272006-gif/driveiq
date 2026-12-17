import React, { useState, useEffect, useRef } from 'react';
import { Car, ImageOff } from 'lucide-react';

interface VehicleImageProps {
  src: string;
  alt: string;
  className?: string;
  objectFit?: 'contain' | 'cover';
  aspectRatio?: string;
  loading?: 'lazy' | 'eager';
  fallbackSrc?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  disablePadding?: boolean;
}

const SAFE_CAR_FALLBACK =
  'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80';

function resolveImageUrl(rawUrl: string): string {
  if (!rawUrl) return '';
  if (rawUrl.startsWith('/') && !rawUrl.startsWith('//')) {
    const base = import.meta.env.BASE_URL || '/';
    const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
    return `${normalizedBase}${rawUrl}`;
  }
  return rawUrl;
}

export const VehicleImage: React.FC<VehicleImageProps> = ({
  src,
  alt,
  className = '',
  objectFit = 'contain',
  aspectRatio,
  loading = 'lazy',
  fallbackSrc,
  fallbackTitle = 'Vehicle Image',
  fallbackSubtitle = 'DriveIQ Automotive Intelligence',
  disablePadding = false
}) => {
  const primaryResolved = resolveImageUrl(src);
  const backupResolved = resolveImageUrl(fallbackSrc || SAFE_CAR_FALLBACK);

  const [activeSrc, setActiveSrc] = useState(primaryResolved || backupResolved);
  const [usedFallback, setUsedFallback] = useState(!primaryResolved);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const nextSrc = primaryResolved || backupResolved;
    setActiveSrc(nextSrc);
    setUsedFallback(!primaryResolved);
    setHasError(false);
    setIsLoading(true);
  }, [primaryResolved, backupResolved]);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setIsLoading(false);
    }
  }, [activeSrc]);

  const handleError = () => {
    if (!usedFallback && backupResolved && activeSrc !== backupResolved) {
      console.warn(`[DriveIQ Image System] Primary image failed ("${activeSrc}"), switching to fallback.`);
      setUsedFallback(true);
      setActiveSrc(backupResolved);
      setIsLoading(true);
      return;
    }
    console.warn(`[DriveIQ Image System] Vehicle image failed to load: "${activeSrc}"`);
    setHasError(true);
    setIsLoading(false);
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  const fitClass =
    objectFit === 'contain'
      ? `object-contain ${disablePadding ? '' : 'p-2 sm:p-2.5'}`
      : 'object-cover';

  if (hasError || !activeSrc) {
    return (
      <div
        className={`w-full h-full ${aspectRatio || ''} min-h-[140px] bg-gradient-to-br from-[#0A101D] via-[#070B14] to-[#05070D] border border-white/10 rounded-xl flex flex-col items-center justify-center text-center p-5 space-y-2.5 relative overflow-hidden select-none`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.12)_0%,transparent_70%)] pointer-events-none" />
        <div className="p-3 rounded-2xl bg-slate-900/90 border border-white/10 text-cyan-400 shadow-inner">
          <Car className="w-7 h-7" />
        </div>
        <div className="space-y-1 z-10">
          <span className="text-xs font-bold text-white block uppercase tracking-wider font-mono">
            {alt || fallbackTitle}
          </span>
          <span className="text-[10px] text-slate-400 font-mono flex items-center justify-center gap-1">
            <ImageOff className="w-3 h-3 text-amber-400" />
            Image Source Unavailable
          </span>
        </div>
        <span className="px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-slate-900 border border-white/10 text-slate-400">
          {fallbackSubtitle}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full ${aspectRatio || ''} overflow-hidden bg-[radial-gradient(ellipse_at_center,rgba(14,25,45,0.9)_0%,#070B14_65%,#05070D_100%)] flex items-center justify-center`}
    >
      {/* Subtle studio floor reflection */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-cyan-500/[0.05] to-transparent pointer-events-none" />

      {isLoading && (
        <div className="absolute inset-0 bg-[#070B14] animate-pulse flex items-center justify-center z-10">
          <Car className="w-6 h-6 text-slate-600 animate-bounce" />
        </div>
      )}

      <img
        ref={imgRef}
        src={activeSrc}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={handleLoad}
        onError={handleError}
        className={`w-full h-full ${fitClass} transition-all duration-500 ${
          isLoading ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
        } ${className}`}
      />
    </div>
  );
};
