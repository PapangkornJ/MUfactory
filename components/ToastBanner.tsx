'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useStore } from '@/lib/store-context';

export function ToastBanner() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[60] no-print">
      <div className="flex items-center gap-2.5 px-4 py-3 rounded-lg bg-dark-surface-container-highest border border-success/50 text-dark-on-surface text-sm shadow-2xl">
        <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
}
