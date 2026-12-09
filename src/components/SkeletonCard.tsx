import React from 'react';

interface SkeletonCardProps {
  count?: number;
}

export function SkeletonCard({ count = 6 }: SkeletonCardProps) {
  return (
    <div
      aria-busy="true"
      aria-label="İçerik yükleniyor"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="animate-pulse overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-4 shadow-sm"
        >
          <div className="mb-3 h-40 w-full rounded-xl bg-slate-200" />
          <div className="mb-2 h-4 w-3/4 rounded bg-slate-200" />
          <div className="h-3 w-1/2 rounded bg-slate-200" />
        </div>
      ))}
    </div>
  );
}
