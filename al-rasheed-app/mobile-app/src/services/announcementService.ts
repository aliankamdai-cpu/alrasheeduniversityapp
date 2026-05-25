import { api, ApiResponse, PaginatedResponse } from './api';

export interface Announcement {
  id: number;
  title: string;
  content: string;
  category: 'urgent' | 'academic' | 'event' | 'general';
  priority: 'high' | 'medium' | 'low';
  author_name: string;
  department?: string;
  is_read: boolean;
  created_at: string;
  expires_at?: string;
}

class AnnouncementService {
  async getAnnouncements(params?: { page?: number; limit?: number; category?: string }): Promise<PaginatedResponse<Announcement>> {
    const response = await api.get<PaginatedResponse<Announcement>>('/announcements', { params });
    return response.data;
  }

  async getAnnouncementById(id: number): Promise<Announcement> {
    const response = await api.get<ApiResponse<Announcement>>(`/announcements/${id}`);
    return response.data.data;
  }

  async markAsRead(id: number): Promise<void> {
    await api.post(`/announcements/${id}/read`);
  }

  async markAllAsRead(): Promise<void> {
    await api.post('/announcements/read-all');
  }

  async getUnreadCount(): Promise<number> {
    const response = await api.get<ApiResponse<{ count: number }>>('/announcements/unread-count');
    return response.data.data.count;
  }
}

export const announcementService = new AnnouncementService();
