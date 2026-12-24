import React, { useState } from 'react';
import { Brand } from '../../types/database';

interface BrandLogoProps {
  brand: Pick<Brand, 'name' | 'slug' | 'logo' | 'shortCode' | 'brandColor'>;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

function getInitials(name: string, shortCode?: string): string {
  if (shortCode) return shortCode.slice(0, 3).toUpperCase();
  const words = name.trim().split(/\s+/);
  if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase();
  return name.slice(0, 3).toUpperCase();
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ brand, size = 'md', className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const dims =
    size === 'sm'
      ? 'w-8 h-8 rounded-lg text-[10px]'
      : size === 'lg'
      ? 'w-14 h-14 rounded-2xl text-base'
      : 'w-11 h-11 rounded-xl text-xs';

  const bg = brand.brandColor || '#2563EB';

  if (brand.logo && !imgFailed) {
    return (
      <div
        className={`${dims} shrink-0 overflow-hidden border border-[var(--border-subtle)] bg-white flex items-center justify-center p-1.5 ${className}`}
      >
        <img
          src={brand.logo}
          alt={`${brand.name} logo`}
          className="w-full h-full object-contain"
          loading="lazy"
          onError={() => setImgFailed(true)}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${dims} shrink-0 flex items-center justify-center font-extrabold tracking-tight border border-white/15 shadow-sm select-none ${className}`}
      style={{ backgroundColor: bg, color: '#FFFFFF' }}
    >
      {getInitials(brand.name, brand.shortCode)}
    </div>
  );
};
