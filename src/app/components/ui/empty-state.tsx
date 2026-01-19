import React from 'react';
import { motion } from 'motion/react';
import { Inbox, Image, Users, Search, AlertCircle } from 'lucide-react';
import { SoftButton } from './soft-button';
import { cn } from '@/lib/utils';

type IconComponent = React.ComponentType<{ className?: string }>;
type IllustrationType = 'memories' | 'feed' | 'family' | 'search' | 'error' | 'default';

interface EmptyStateProps {
  icon?: IconComponent;
  illustration?: IllustrationType;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  variant?: 'default' | 'compact';
  className?: string;
}

const illustrationIcons: Record<IllustrationType, IconComponent> = {
  memories: Image,
  feed: Inbox,
  family: Users,
  search: Search,
  error: AlertCircle,
  default: Inbox,
};

const illustrationColors: Record<IllustrationType, string> = {
  memories: 'bg-memory-lavender-100 text-memory-lavender-600',
  feed: 'bg-honey-100 text-honey-600',
  family: 'bg-sage-100 text-sage-600',
  search: 'bg-heritage-blue-100 text-heritage-blue-600',
  error: 'bg-red-100 text-red-500',
  default: 'bg-muted text-muted-foreground',
};

export function EmptyState({
  icon,
  illustration = 'default',
  title,
  description,
  action,
  variant = 'default',
  className,
}: EmptyStateProps) {
  const IconComponent = icon || illustrationIcons[illustration];
  const colorClass = illustrationColors[illustration];

  const isCompact = variant === 'compact';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={cn(
        'flex flex-col items-center justify-center text-center',
        isCompact ? 'py-8 px-4' : 'py-16 px-6',
        className
      )}
    >
      {/* Icon container with soft neumorphic styling */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 200, damping: 15 }}
        className={cn(
          'rounded-full flex items-center justify-center mb-4',
          '[box-shadow:var(--shadow-neu-light)]',
          isCompact ? 'p-3' : 'p-5',
          colorClass
        )}
      >
        <IconComponent className={isCompact ? 'w-6 h-6' : 'w-10 h-10'} />
      </motion.div>

      {/* Title */}
      <motion.h3
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className={cn(
          'font-medium text-foreground',
          isCompact ? 'text-base mb-1' : 'text-xl mb-2'
        )}
      >
        {title}
      </motion.h3>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className={cn(
          'text-muted-foreground max-w-sm',
          isCompact ? 'text-sm mb-3' : 'text-base mb-6'
        )}
      >
        {description}
      </motion.p>

      {/* Action button */}
      {action && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <SoftButton
            onClick={action.onClick}
            size={isCompact ? 'sm' : 'md'}
            variant="primary"
          >
            {action.label}
          </SoftButton>
        </motion.div>
      )}
    </motion.div>
  );
}

// Pre-configured empty states for common use cases
export function FeedEmptyState({ onUpload }: { onUpload?: () => void }) {
  return (
    <EmptyState
      illustration="feed"
      title="Your family feed is empty"
      description="Upload a memory to get started sharing moments with your family!"
      action={onUpload ? { label: 'Upload Memory', onClick: onUpload } : undefined}
    />
  );
}

export function MemoriesEmptyState({ onUpload }: { onUpload?: () => void }) {
  return (
    <EmptyState
      illustration="memories"
      title="No memories yet"
      description="Be the first to share a special moment with your family!"
      action={onUpload ? { label: 'Add Memory', onClick: onUpload } : undefined}
    />
  );
}

export function FamilyEmptyState({ onInvite }: { onInvite?: () => void }) {
  return (
    <EmptyState
      illustration="family"
      title="Your family tree is waiting"
      description="Invite family members to start building your family tree together."
      action={onInvite ? { label: 'Invite Family', onClick: onInvite } : undefined}
    />
  );
}

export function SearchEmptyState({ query }: { query?: string }) {
  return (
    <EmptyState
      illustration="search"
      title="No results found"
      description={query ? `We couldn't find anything matching "${query}"` : 'Try adjusting your search or filters.'}
      variant="compact"
    />
  );
}
