import apiClient from '../lib/api-client';
import type { MemoryCreateRequest, MemoryUpdateRequest, Memory } from '../../../contracts/types';

export interface CreateMemoryRequest extends MemoryCreateRequest {
  status?: 'draft' | 'published' | 'archived';
}

/**
 * Normalize memory request data to ensure proper date formatting.
 */
function normalizeMemoryRequest(data: CreateMemoryRequest | Partial<CreateMemoryRequest>): MemoryCreateRequest | MemoryUpdateRequest {
  return {
    ...data,
    capturedAt: data.capturedAt || new Date().toISOString(),
  };
}

export const memoryService = {
  async createMemory(data: CreateMemoryRequest): Promise<Memory> {
    const normalizedData = normalizeMemoryRequest(data);
    const response = await apiClient.post('/memories', normalizedData);
    return response.data;
  },

  async getMemory(memoryId: string): Promise<Memory> {
    const response = await apiClient.get(`/memories/${memoryId}`);
    return response.data;
  },

  async updateMemory(memoryId: string, data: Partial<CreateMemoryRequest>): Promise<Memory> {
    const normalizedData = normalizeMemoryRequest(data);
    const response = await apiClient.patch(`/memories/${memoryId}`, normalizedData);
    return response.data;
  },

  async deleteMemory(memoryId: string): Promise<void> {
    await apiClient.delete(`/memories/${memoryId}`);
  },

  async listMemories(params?: {
    status?: string;
    page?: number;
    page_size?: number;
  }) {
    const response = await apiClient.get('/memories', { params });
    return response.data;
  },

  async addMediaToMemory(memoryId: string, media: any) {
    const response = await apiClient.post(`/memories/${memoryId}/media`, media);
    return response.data;
  },

  async deleteMediaFromMemory(memoryId: string, mediaId: string): Promise<void> {
    await apiClient.delete(`/memories/${memoryId}/media/${mediaId}`);
  }
};
