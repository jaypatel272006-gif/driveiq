import React, { useState, useEffect, useRef } from 'react';
import { VehicleImageAngle, VehicleImageRecord } from '../../types/database';
import { VehicleImageSet } from '../../types/car';
import { VehicleImage } from './VehicleImage';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ImageOff,
  CheckCircle2,
  Clock,
  ExternalLink
} from 'lucide-react';

export const IMAGE_ANGLE_META: Record<
  VehicleImageAngle,
  { label: string; group: 'exterior' | 'interior' | 'practicality' }
> = {
  hero: { label: 'Primary Hero', group: 'exterior' },
  front_three_quarter: { label: 'Front 3/4 View', group: 'exterior' },
  front: { label: 'Front View', group: 'exterior' },
  side: { label: 'Side View', group: 'exterior' },
  rear: { label: 'Rear View', group: 'exterior' },
  rear_three_quarter: { label: 'Rear 3/4 View', group: 'exterior' },
  interior_dashboard: { label: 'Dashboard', group: 'interior' },
  front_seats: { label: 'Front Seats', group: 'interior' },
  rear_seats: { label: 'Rear Seats', group: 'interior' },
  infotainment: { label: 'Infotainment', group: 'interior' },
  boot_space: { label: 'Boot Space', group: 'practicality' }
};

export const ALL_GALLERY_ANGLES: VehicleImageAngle[] = [
  'front',
  'rear',
  'side',
  'front_three_quarter',
  'rear_three_quarter',
  'interior_dashboard',
  'front_seats',
  'rear_seats',
  'infotainment',
  'boot_space'
];

interface VehicleGalleryProps {
  images: VehicleImageSet;
  records?: VehicleImageRecord[];
  vehicleName: string;
}

type GalleryTab = 'all' | 'exterior' | 'interior' | 'practicality';

export const VehicleGallery: React.FC<VehicleGalleryProps> = ({ images, records, vehicleName }) => {
  const [activeTab, setActiveTab] = useState<GalleryTab>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Build authoritative gallery list ONLY from real assigned URLs (never duplicate hero into unrelated angles!)
  const allSlides: VehicleImageRecord[] = React.useMemo(() => {
    if (records && records.length > 0) {
      return records.filter(r => Boolean(r.imageUrl));
    }

    const legacyMap: [VehicleImageAngle, string | undefined][] = [
      ['front_three_quarter', images.front_three_quarter || images.hero],
      ['front', images.front],
      ['rear', images.rear],
      ['side', images.side],
      ['rear_three_quarter', images.rear_three_quarter],
      ['interior_dashboard', images.dashboard || images.interior],
      ['front_seats', images.front_seats],
      ['rear_seats', images.rear_seats],
      ['infotainment', images.infotainment],
      ['boot_space', images.boot_space]
    ];

    const seen = new Set<string>();
    const list: VehicleImageRecord[] = [];
    legacyMap.forEach(([angle, url], idx) => {
      if (!url) return;
      // Avoid pretending the exact hero photo is also the rear/interior/boot angle
      if (idx > 0 && seen.has(url)) return;
      seen.add(url);
      list.push({
        id: `legacy-${angle}-${idx}`,
        vehicleId: vehicleName,
        imageType: angle,
        imageUrl: url,
        caption: `${vehicleName} — ${IMAGE_ANGLE_META[angle].label}`,
        verificationStatus: 'third_party_reported',
        isPrimary: idx === 0,
        sortOrder: idx
      });
    });
    return list;
  }, [images, records, vehicleName]);

  const tabSlides =
    activeTab === 'all'
      ? allSlides
      : allSlides.filter(s => IMAGE_ANGLE_META[s.imageType]?.group === activeTab);

  useEffect(() => {
    setActiveIndex(0);
  }, [activeTab, vehicleName]);

  useEffect(() => {
    if (!isFullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
      if (e.key === 'ArrowRight' && tabSlides.length > 1) {
        setActiveIndex(i => (i + 1) % tabSlides.length);
      }
      if (e.key === 'ArrowLeft' && tabSlides.length > 1) {
        setActiveIndex(i => (i - 1 + tabSlides.length) % tabSlides.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isFullscreen, tabSlides.length]);

  const activeSlide = tabSlides[activeIndex];
  const isInteriorAngle =
    activeSlide &&
    (IMAGE_ANGLE_META[activeSlide.imageType]?.group === 'interior' ||
      activeSlide.imageType === 'boot_space');

  const handleNext = () => {
    if (tabSlides.length > 1) setActiveIndex(i => (i + 1) % tabSlides.length);
  };
  const handlePrev = () => {
    if (tabSlides.length > 1) setActiveIndex(i => (i - 1 + tabSlides.length) % tabSlides.length);
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 45) {
      if (diff < 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const tabCounts: Record<GalleryTab, number> = {
    all: allSlides.length,
    exterior: allSlides.filter(s => IMAGE_ANGLE_META[s.imageType]?.group === 'exterior').length,
    interior: allSlides.filter(s => IMAGE_ANGLE_META[s.imageType]?.group === 'interior').length,
    practicality: allSlides.filter(s => IMAGE_ANGLE_META[s.imageType]?.group === 'practicality').length
  };

  return (
    <div className="space-y-3.5">
      {/* Angle Group Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5" role="tablist" aria-label="Gallery view tabs">
        {([
          ['all', 'All Views'],
          ['exterior', 'Exterior'],
          ['interior', 'Interior'],
          ['practicality', 'Boot Space']
        ] as [GalleryTab, string][]).map(([key, label]) => {
          const active = activeTab === key;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(key)}
              className={`min-h-[38px] px-3 rounded-xl border text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                active
                  ? 'bg-[#2563EB] border-blue-400 text-white'
                  : 'card-level-1 text-slate-300 hover:border-cyan-400/50'
              }`}
            >
              {label} ({tabCounts[key]})
            </button>
          );
        })}
      </div>

      {/* Primary Display Stage */}
      <div
        className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[#080D18]"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {activeSlide ? (
          <>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0.35 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.35 }}
                transition={{ duration: 0.2 }}
                className="w-full h-full"
              >
                <VehicleImage
                  src={activeSlide.imageUrl}
                  alt={activeSlide.caption || `${vehicleName} ${IMAGE_ANGLE_META[activeSlide.imageType]?.label}`}
                  objectFit={isInteriorAngle ? 'cover' : 'contain'}
                  loading="eager"
                />
              </motion.div>
            </AnimatePresence>

            {/* Caption + Verification Chip */}
            <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <span className="stage-chip px-3 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1.5">
                {IMAGE_ANGLE_META[activeSlide.imageType]?.label || 'Vehicle Photo'}
                {tabSlides.length > 1 && (
                  <span className="opacity-75 tabular-nums">({activeIndex + 1}/{tabSlides.length})</span>
                )}
              </span>

              <span className="stage-chip px-2.5 py-1 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1">
                {activeSlide.verificationStatus === 'officially_verified' ? (
                  <>
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Verified Photo
                  </>
                ) : (
                  <>
                    <Clock className="w-3 h-3 text-amber-400" /> Third-Party / Pending
                  </>
                )}
              </span>
            </div>

            {/* Prev / Next + Fullscreen Controls */}
            {tabSlides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="stage-icon-btn stage-icon-btn-idle !min-w-[40px] !min-h-[40px] absolute left-3 top-1/2 -translate-y-1/2"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="stage-icon-btn stage-icon-btn-idle !min-w-[40px] !min-h-[40px] absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => setIsFullscreen(true)}
              aria-label="Open fullscreen image viewer"
              className="stage-icon-btn stage-icon-btn-idle !min-w-[40px] !min-h-[40px] absolute top-3 right-3"
              title="Fullscreen viewer"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 space-y-2 card-level-1 rounded-2xl">
            <ImageOff className="w-9 h-9 text-amber-400" />
            <p className="text-sm font-bold text-white">Image unavailable for this angle</p>
            <p className="text-xs text-slate-400 max-w-xs">
              We do not display unrelated photographs for missing angles. Administrators can upload a verified photo in the Image Studio.
            </p>
          </div>
        )}
      </div>

      {/* Attribution Line */}
      {activeSlide && (activeSlide.attribution || activeSlide.sourceUrl) && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 px-1">
          <span>
            Source: {activeSlide.attribution || 'Reference media'}
            {activeSlide.license ? ` · ${activeSlide.license}` : ''}
          </span>
          {activeSlide.sourceUrl && (
            <a
              href={activeSlide.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline inline-flex items-center gap-1"
            >
              View source <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      )}

      {/* Thumbnails Strip */}
      {tabSlides.length > 1 && (
        <div className="flex items-center gap-2.5 overflow-x-auto pb-1 no-scrollbar">
          {tabSlides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${IMAGE_ANGLE_META[slide.imageType]?.label || slide.imageType}`}
              className={`relative shrink-0 w-24 aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                idx === activeIndex
                  ? 'border-cyan-400 scale-[1.03]'
                  : 'border-[var(--border-subtle)] opacity-75 hover:opacity-100'
              }`}
            >
              <VehicleImage
                src={slide.imageUrl}
                alt={IMAGE_ANGLE_META[slide.imageType]?.label || vehicleName}
                objectFit={IMAGE_ANGLE_META[slide.imageType]?.group === 'interior' ? 'cover' : 'contain'}
                disablePadding
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Viewer */}
      <AnimatePresence>
        {isFullscreen && activeSlide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${vehicleName} fullscreen image viewer`}
            className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              aria-label="Close fullscreen viewer"
              className="stage-icon-btn stage-icon-btn-idle absolute top-4 right-4 z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full max-w-5xl aspect-[16/10] flex items-center justify-center">
              <img
                src={activeSlide.imageUrl}
                alt={activeSlide.caption || vehicleName}
                className="max-w-full max-h-[75vh] object-contain rounded-xl"
              />
              {tabSlides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous fullscreen image"
                    className="stage-icon-btn stage-icon-btn-idle absolute left-2 top-1/2 -translate-y-1/2"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next fullscreen image"
                    className="stage-icon-btn stage-icon-btn-idle absolute right-2 top-1/2 -translate-y-1/2"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <p className="mt-4 text-sm font-semibold text-white">
              {activeSlide.caption || `${vehicleName} — ${IMAGE_ANGLE_META[activeSlide.imageType]?.label}`}
              {tabSlides.length > 1 ? ` (${activeIndex + 1}/${tabSlides.length})` : ''}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
