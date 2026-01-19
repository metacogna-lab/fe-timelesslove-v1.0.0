import React from 'react';
import { motion } from 'motion/react';
import { Skeleton } from '../skeleton';
import { GlassCard } from '../glass-card';

interface MemoryCardSkeletonProps {
  index?: number;
}

export function MemoryCardSkeleton({ index = 0 }: MemoryCardSkeletonProps) {
  // Vary heights for masonry effect
  const heights = ['aspect-[4/5]', 'aspect-[3/4]', 'aspect-square', 'aspect-[4/5]'];
  const aspectClass = heights[index % heights.length];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="break-inside-avoid mb-4"
    >
      <GlassCard
        className="overflow-hidden p-0 bg-white/20 dark:bg-black/20 border-white/30"
        blur="md"
      >
        {/* Image skeleton with varied aspect ratios */}
        <Skeleton className={`w-full ${aspectClass}`} />

        {/* Footer skeleton */}
        <div className="p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Skeleton className="w-6 h-6 rounded-full" />
            <Skeleton className="h-3 w-20" />
          </div>
          <Skeleton className="h-5 w-10 rounded-full" />
        </div>
      </GlassCard>
    </motion.div>
  );
}

export function MemoryGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <MemoryCardSkeleton key={i} index={i} />
      ))}
    </div>
  );
}
