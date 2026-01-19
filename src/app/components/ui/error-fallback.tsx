import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { SoftButton } from './soft-button';
import { SoftCard } from './soft-card';
import { cn } from '@/lib/utils';

interface ErrorFallbackProps {
  error?: Error;
  resetErrorBoundary?: () => void;
  variant?: 'page' | 'section' | 'inline';
  title?: string;
  description?: string;
}

export function ErrorFallback({
  error,
  resetErrorBoundary,
  variant = 'section',
  title = 'Something went wrong',
  description = "We're sorry, but something unexpected happened. Please try again.",
}: ErrorFallbackProps) {
  const isPage = variant === 'page';
  const isInline = variant === 'inline';

  const handleGoHome = () => {
    window.location.href = '/';
  };

  if (isInline) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center gap-3 p-4 rounded-lg bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800"
      >
        <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-red-800 dark:text-red-200">{title}</p>
          {error?.message && (
            <p className="text-xs text-red-600 dark:text-red-400 mt-0.5 truncate">
              {error.message}
            </p>
          )}
        </div>
        {resetErrorBoundary && (
          <button
            onClick={resetErrorBoundary}
            className="text-red-600 hover:text-red-700 dark:text-red-400"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        'flex items-center justify-center',
        isPage ? 'min-h-screen p-4' : 'py-16 px-4'
      )}
    >
      <SoftCard
        variant="elevated"
        className={cn(
          'text-center',
          isPage ? 'max-w-md w-full p-8' : 'max-w-sm w-full p-6'
        )}
      >
        {/* Icon */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
          className="mx-auto mb-4 p-4 rounded-full bg-red-100 dark:bg-red-900/30 w-fit"
        >
          <AlertTriangle className={cn(
            'text-red-500',
            isPage ? 'w-10 h-10' : 'w-8 h-8'
          )} />
        </motion.div>

        {/* Title */}
        <h2 className={cn(
          'font-semibold text-foreground mb-2',
          isPage ? 'text-2xl' : 'text-xl'
        )}>
          {title}
        </h2>

        {/* Description */}
        <p className="text-muted-foreground text-sm mb-6">
          {description}
        </p>

        {/* Error details (dev mode) */}
        {error?.message && process.env.NODE_ENV === 'development' && (
          <div className="mb-6 p-3 rounded-lg bg-muted/50 text-left">
            <p className="text-xs font-mono text-muted-foreground break-all">
              {error.message}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className={cn(
          'flex gap-3',
          isPage ? 'flex-col sm:flex-row justify-center' : 'justify-center'
        )}>
          {resetErrorBoundary && (
            <SoftButton
              onClick={resetErrorBoundary}
              variant="primary"
              className="gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </SoftButton>
          )}
          {isPage && (
            <SoftButton
              onClick={handleGoHome}
              variant="secondary"
              className="gap-2"
            >
              <Home className="w-4 h-4" />
              Go Home
            </SoftButton>
          )}
        </div>
      </SoftCard>
    </motion.div>
  );
}
