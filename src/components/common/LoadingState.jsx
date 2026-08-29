import React from 'react';

export default function LoadingState({ rows = 3, type = 'table' }) {
  if (type === 'card') {
    return (
      <div className="bg-bgSecondary border border-borderColor rounded-xl p-6 flex flex-col gap-3 animate-pulse">
        <div className="h-4 bg-bgTertiary rounded w-1/3"></div>
        <div className="h-8 bg-bgTertiary rounded w-2/3"></div>
        <div className="h-3 bg-bgTertiary rounded w-1/2"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3.5 p-4 animate-pulse w-full">
      {Array.from({ length: rows }).map((_, idx) => (
        <div key={idx} className="flex gap-4">
          <div className="h-3 bg-bgTertiary rounded w-12"></div>
          <div className="h-3 bg-bgTertiary rounded flex-1"></div>
          <div className="h-3 bg-bgTertiary rounded w-24"></div>
          <div className="h-3 bg-bgTertiary rounded w-16"></div>
        </div>
      ))}
    </div>
  );
}
