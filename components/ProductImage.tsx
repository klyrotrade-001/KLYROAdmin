'use client';

import { useState } from 'react';
import Image, { ImageProps } from 'next/image';

const PLACEHOLDER_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23F7F8F6'/%3E%3Crect x='145' y='135' width='110' height='90' rx='12' fill='%23E8ECE6'/%3E%3Ccircle cx='178' cy='165' r='11' fill='%23005E23' fill-opacity='0.35'/%3E%3Cpath d='M155 215l32-32 22 22 18-16 20 26H155z' fill='%23005E23' fill-opacity='0.45'/%3E%3Ctext x='200' y='255' text-anchor='middle' font-family='sans-serif' font-size='13' font-weight='600' fill='%23777777'%3EKLYRO%3C/text%3E%3C/svg%3E";

// Allow unoptimized to be passed explicitly (e.g. preview blob URLs)
type ProductImageProps = Omit<ImageProps, 'src' | 'unoptimized'> & {
  src?: ImageProps['src'] | null;
  unoptimized?: boolean;
};

export default function ProductImage({ src, unoptimized, onError, ...props }: ProductImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const normalizedSrc = typeof src === 'string' ? src.trim() : src;
  const failedCurrent = typeof normalizedSrc === 'string' && failedSrc === normalizedSrc;
  const resolvedSrc = !normalizedSrc || failedCurrent ? PLACEHOLDER_IMAGE : normalizedSrc;
  const isInlineOrRemote =
    typeof resolvedSrc === 'string' &&
    (resolvedSrc.startsWith('data:') || resolvedSrc.startsWith('blob:') || resolvedSrc.startsWith('http'));

  return (
    <Image
      src={resolvedSrc}
      unoptimized={unoptimized ?? isInlineOrRemote}
      onError={(e) => {
        if (typeof normalizedSrc === 'string' && normalizedSrc && failedSrc !== normalizedSrc) {
          setFailedSrc(normalizedSrc);
        }
        onError?.(e);
      }}
      {...props}
    />
  );
}
