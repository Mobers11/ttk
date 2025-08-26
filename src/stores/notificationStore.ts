import { create } from 'zustand';
import { Notification } from '../types';
import { mockNotifications } from '../data/mockData';

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
  fetchNotifications: (userId: string) => Promise<void>;
  markAsRead: (notificationId: string) => Promise<void>;
  markAllAsRead: (userId: string) => Promise<void>;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],
  unreadCount: 0,
  isLoading: false,

  fetchNotifications: async (userId: string) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    const userNotifications = mockNotifications.filter(n => n.userId === userId);
    const unreadCount = userNotifications.filter(n => !n.isRead).length;
    
    set({ 
      notifications: userNotifications, 
      unreadCount,
      isLoading: false 
    });
  },

  markAsRead: async (notificationId: string) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 300));
    
    set(state => {
      const updatedNotifications = state.notifications.map(notification => {
        if (notification.id === notificationId) {
          return { ...notification, isRead: true };
        }
        return notification;
      });
      
      const unreadCount = updatedNotifications.filter(n => !n.isRead).length;
      
      return {
        notifications: updatedNotifications,
        unreadCount,
        isLoading: false
      };
    });
  },

  markAllAsRead: async (userId: string) => {
    set({ isLoading: true });
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    set(state => {
      const updatedNotifications = state.notifications.map(notification => {
        if (notification.userId === userId) {
          return { ...notification, isRead: true };
        }
        return notification;
      });
      
      return {
        notifications: updatedNotifications,
        unreadCount: 0,
        isLoading: false
      };
    });
  }
}));