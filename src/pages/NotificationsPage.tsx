import React, { useEffect } from 'react';
import { Bell, Check, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { useNotificationStore } from '../stores/notificationStore';
import { useAuthStore } from '../stores/authStore';
import { formatDate, formatTime } from '../lib/utils';

const NotificationsPage: React.FC = () => {
  const { user } = useAuthStore();
  const { notifications, fetchNotifications, markAsRead, markAllAsRead, isLoading } = useNotificationStore();

  useEffect(() => {
    if (user) {
      fetchNotifications(user.id);
    }
  }, [user, fetchNotifications]);

  if (!user) return null;

  const handleMarkAllAsRead = async () => {
    await markAllAsRead(user.id);
  };

  const handleMarkAsRead = async (notificationId: string) => {
    await markAsRead(notificationId);
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <Badge variant="success">Success</Badge>;
      case 'warning':
        return <Badge variant="warning">Warning</Badge>;
      case 'error':
        return <Badge variant="error">Error</Badge>;
      case 'info':
      default:
        return <Badge variant="primary">Info</Badge>;
    }
  };

  return (
    <div className="pt-16 md:pl-64">
      <div className="pb-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-600 mt-1">Stay updated with your tasks and rewards</p>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          leftIcon={<Check size={16} />}
          onClick={handleMarkAllAsRead}
          disabled={isLoading || notifications.every(n => n.isRead)}
        >
          Mark all as read
        </Button>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Notifications</CardTitle>
          <Bell className="h-5 w-5 text-gray-400" />
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center items-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
            </div>
          ) : notifications.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No notifications yet</p>
              <p className="text-sm text-gray-400 mt-1">You'll see updates here as you complete tasks</p>
            </div>
          ) : (
            <div className="space-y-4">
              {notifications.map((notification) => (
                <div 
                  key={notification.id} 
                  className={`p-4 border rounded-lg ${
                    notification.isRead ? 'bg-white' : 'bg-primary-50 border-primary-100'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center mb-1">
                        {getNotificationIcon(notification.type)}
                        <span className="ml-2 font-medium">{notification.title}</span>
                      </div>
                      <p className="text-gray-600 text-sm">{notification.message}</p>
                      <div className="flex items-center mt-2 text-xs text-gray-500">
                        <span>{formatDate(notification.createdAt)} at {formatTime(notification.createdAt)}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center ml-4">
                      {notification.link && (
                        <Button
                          variant="outline"
                          size="sm"
                          rightIcon={<ExternalLink size={14} />}
                          className="mr-2"
                        >
                          View
                        </Button>
                      )}
                      
                      {!notification.isRead && (
                        <Button
                          variant="secondary"
                          size="sm"
                          leftIcon={<Check size={14} />}
                          onClick={() => handleMarkAsRead(notification.id)}
                        >
                          Mark read
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default NotificationsPage;