import React, { useState, useEffect } from 'react';
import { VehicleImageSet } from '../../types/car';
import { VehicleImage } from './VehicleImage';
import { motion, AnimatePresence } from 'framer-motion';

interface VehicleGalleryProps {
  images: VehicleImageSet;
  vehicleName: string;
}

export const VehicleGallery: React.FC<VehicleGalleryProps> = ({ images, vehicleName }) => {
  const angles: { key: keyof VehicleImageSet; label: string }[] = [
    { key: 'hero', label: 'Hero View' },
    { key: 'front', label: 'Front Exterior' },
    { key: 'side', label: 'Side Profile' },
    { key: 'rear', label: 'Rear Styling' },
    { key: 'interior', label: 'Interior Lounge' },
    { key: 'dashboard', label: 'Cockpit Dashboard' }
  ];

  const availableImages = angles.filter(a => !!images[a.key]);
  const [activeKey, setActiveKey] = useState<keyof VehicleImageSet>('hero');

  useEffect(() => {
    setActiveKey('hero');
  }, [images.hero, vehicleName]);

  const activeSrc = images[activeKey] || images.hero;
  const activeObjectFit = activeKey === 'interior' || activeKey === 'dashboard' ? 'cover' : 'contain';

  return (
    <div className="space-y-4">
      {/* Standardized 16:10 Dark Showroom Stage */}
      <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#05070D]">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeKey}-${activeSrc}`}
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.22 }}
            className="w-full h-full"
          >
            <VehicleImage
              src={activeSrc}
              alt={`${vehicleName} ${activeKey}`}
              objectFit={activeObjectFit}
              loading="eager"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-3.5 left-3.5 bg-[#05070D]/85 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-xs font-mono font-bold text-cyan-400">
          {angles.find(a => a.key === activeKey)?.label || 'Hero View'}
        </div>
      </div>

      {/* Thumbnails Bar */}
      {availableImages.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-1 no-scrollbar">
          {availableImages.map(img => (
            <button
              key={img.key}
              type="button"
              onClick={() => setActiveKey(img.key)}
              aria-label={`View ${vehicleName} ${img.label}`}
              className={`relative flex-shrink-0 w-24 aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all ${
                activeKey === img.key
                  ? 'border-cyan-400 scale-[1.03] shadow-lg shadow-cyan-500/20'
                  : 'border-slate-800 opacity-65 hover:opacity-100'
              }`}
            >
              <VehicleImage
                src={images[img.key]!}
                alt={`${vehicleName} ${img.label}`}
                objectFit="contain"
                disablePadding
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
