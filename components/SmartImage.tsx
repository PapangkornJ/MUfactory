'use client';

import React, { useState } from 'react';
import { Wrench } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SmartImage({ src, alt, className = '' }: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-dark-surface-container text-dark-on-surface-variant p-4 ${className}`}
      >
        <Wrench className="w-8 h-8 text-dark-primary mb-2 opacity-70" />
        <span className="text-xs text-center line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
