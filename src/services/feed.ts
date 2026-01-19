import apiClient from '../lib/api-client';
import type { Memory, ReactionType, Comment, Reaction, PaginatedResponse } from '../../../contracts/types';

export interface FeedFilters {
  page?: number;
  pageSize?: number;
  status?: string;
  userId?: string;
  tags?: string;
  searchQuery?: string;
  orderBy?: 'feedScore' | 'createdAt' | 'capturedAt';
  orderDirection?: 'asc' | 'desc';
}

export interface MemoryFeedItem extends Memory {
  createdByName: string;
  feedScore: number;
  hasMore: boolean;
}

export interface FeedResponse extends PaginatedResponse<MemoryFeedItem> {
  pagination: {
    page: number;
    pageSize: number;
    totalPages: number;
  };
  totalCount?: number;
  hasMore: boolean;
}

export const feedService = {
  async getFeed(filters: FeedFilters = {}): Promise<FeedResponse> {
    const response = await apiClient.get('/feed', { params: filters });

    // Validate response structure
    if (!response.data.items || !Array.isArray(response.data.items)) {
      throw new Error('Invalid feed response structure: missing or invalid items array');
    }

    if (!response.data.pagination) {
      throw new Error('Invalid feed response structure: missing pagination metadata');
    }

    return {
      items: response.data.items,
      pagination: response.data.pagination,
      totalCount: response.data.totalCount,
      hasMore: response.data.hasMore || false,
    };
  },

  async getReactions(memoryId: string): Promise<Reaction[]> {
    const response = await apiClient.get(`/feed/memories/${memoryId}/reactions`);
    return response.data;
  },

  async createReaction(memoryId: string, type: ReactionType) {
    const response = await apiClient.post(`/feed/memories/${memoryId}/reactions`, {
      type,
    });
    return response.data;
  },

  async deleteReaction(memoryId: string, reactionId: string) {
    await apiClient.delete(`/feed/memories/${memoryId}/reactions/${reactionId}`);
  },

  async createComment(memoryId: string, body: string, parentId?: string) {
    const response = await apiClient.post(`/feed/memories/${memoryId}/comments`, {
      body,
      parentId,
    });
    return response.data;
  },

  async getComments(memoryId: string): Promise<Comment[]> {
    const response = await apiClient.get(`/feed/memories/${memoryId}/comments`);
    return response.data;
  }
};
