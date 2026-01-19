import React, { useState, useEffect } from 'react';
import { Virtuoso } from 'react-virtuoso';
import { motion } from 'motion/react';
import { FeedItem } from './FeedItem';
import { useAuth } from '../../../contexts/AuthContext';
import { feedService } from '../../../services/feed';
import { Loader2 } from 'lucide-react';
import { FeedSkeletonList } from '../ui/skeletons';
import { FeedEmptyState } from '../ui/empty-state';

export function FeedView() {
  const { user, profile } = useAuth();
  const [feedItems, setFeedItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);

  // Use cursor-based pagination
  const [nextCursor, setNextCursor] = useState<string | undefined>();

  useEffect(() => {
    if (profile?.family_unit_id) {
      loadFeed(true);
    }
  }, [profile?.family_unit_id]);

  const loadFeed = async (reset = false) => {
    if (!profile?.family_unit_id || !user) return;

    try {
      if (reset) setLoading(true);

      const filters = {
        pageSize: 10,
        ...(reset ? {} : { nextCursor }),
      };

      const response = await feedService.getFeed(filters);

      if (reset) {
        setFeedItems(response.items);
      } else {
        setFeedItems(prev => [...prev, ...response.items]);
      }

      setNextCursor(response.nextCursor);
      setHasMore(!!response.nextCursor);

    } catch (err) {
      console.error('Feed load error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && feedItems.length === 0) {
    return <FeedSkeletonList count={3} />;
  }

  if (feedItems.length === 0) {
    return <FeedEmptyState />;
  }

  return (
    <div className="max-w-xl mx-auto w-full h-full min-h-[500px]">
      <Virtuoso
        useWindowScroll
        data={feedItems}
        endReached={() => hasMore && loadFeed(false)}
        itemContent={(index, memory) => (
          <FeedItem key={memory.id} memory={memory} />
        )}
        components={{
          Footer: () => (
            <div className="flex justify-center py-4">
              {hasMore && <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />}
              {!hasMore && feedItems.length > 0 && (
                <p className="text-xs text-muted-foreground">You're all caught up!</p>
              )}
            </div>
          )
        }}
      />
    </div>
  );
}
