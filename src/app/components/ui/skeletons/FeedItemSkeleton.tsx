import React from 'react';
import { motion } from 'motion/react';
import { Skeleton } from '../skeleton';
import { GlassCard } from '../glass-card';

interface FeedItemSkeletonProps {
  index?: number;
}

export function FeedItemSkeleton({ index = 0 }: FeedItemSkeletonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      <GlassCard className="mb-6 p-0 overflow-hidden bg-white/40 dark:bg-black/40 border-white/20">
        {/* Header skeleton */}
        <div className="p-4 flex items-center gap-3">
          <Skeleton className="w-10 h-10 rounded-full" />
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-5 w-12 rounded-full" />
            </div>
            <Skeleton className="h-3 w-16" />
          </div>
        </div>

        {/* Media skeleton */}
        <Skeleton className="w-full aspect-square sm:aspect-[4/3]" />

        {/* Actions & Caption skeleton */}
        <div className="p-4 space-y-3">
          <div className="flex items-center gap-4">
            <Skeleton className="w-6 h-6 rounded" />
            <Skeleton className="w-6 h-6 rounded" />
          </div>
          <Skeleton className="h-3 w-16" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export function FeedSkeletonList({ count = 3 }: { count?: number }) {
  return (
    <div className="max-w-xl mx-auto w-full">
      {Array.from({ length: count }).map((_, i) => (
        <FeedItemSkeleton key={i} index={i} />
      ))}
    </div>
  );
}
