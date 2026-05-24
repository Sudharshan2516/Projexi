import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, Check, Trash2, DollarSign, Users, Eye, MessageSquare, 
  Calendar, Briefcase, CheckCircle, X
} from 'lucide-react';
import { notificationsApi } from '../lib/api';

export function Notifications() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, unread, read

  useEffect(() => {
    if (profile?.id) {
      loadNotifications();
    }
  }, [profile]);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      const { notifications: data } = await notificationsApi.getNotifications(profile.id, 100);
      setNotifications(data || []);
    } catch (error) {
      console.error('Error loading notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await notificationsApi.markAsRead(id);
      setNotifications(notifications.map(n => 
        n.id === id ? { ...n, read: true } : n
      ));
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await notificationsApi.markAllAsRead(profile.id);
      setNotifications(notifications.map(n => ({ ...n, read: true })));
    } catch (error) {
      console.error('Error marking all as read:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await notificationsApi.deleteNotification(id);
      setNotifications(notifications.filter(n => n.id !== id));
    } catch (error) {
      console.error('Error deleting notification:', error);
    }
  };

  const handleNotificationClick = (notification) => {
    if (!notification.read) {
      handleMarkAsRead(notification.id);
    }
    if (notification.link) {
      navigate(notification.link);
    }
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'investment':
        return { icon: DollarSign, color: 'from-green-500 to-emerald-500' };
      case 'connection':
        return { icon: Users, color: 'from-blue-500 to-cyan-500' };
      case 'message':
        return { icon: MessageSquare, color: 'from-purple-500 to-pink-500' };
      case 'event':
        return { icon: Calendar, color: 'from-orange-500 to-amber-500' };
      case 'idea_view':
        return { icon: Eye, color: 'from-cyan-500 to-teal-500' };
      case 'product_inquiry':
        return { icon: Briefcase, color: 'from-violet-500 to-purple-500' };
      default:
        return { icon: Bell, color: 'from-slate-500 to-slate-400' };
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'read') return n.read;
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <Bell className="w-12 h-12 animate-pulse mx-auto mb-4" style={{ color: 'var(--accent-purple)' }} />
          <p style={{ color: 'var(--text-secondary)' }}>Loading notifications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold gradient-text mb-2">Notifications</h1>
          <p style={{ color: 'var(--text-muted)' }}>
            {unreadCount > 0 ? `You have ${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllAsRead}
            className="btn-secondary flex items-center gap-2"
          >
            <CheckCircle size={16} />
            Mark All Read
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {[
          { id: 'all', label: 'All', count: notifications.length },
          { id: 'unread', label: 'Unread', count: unreadCount },
          { id: 'read', label: 'Read', count: notifications.length - unreadCount },
        ].map(f => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`filter-tab ${filter === f.id ? 'active' : ''}`}
          >
            {f.label}
            <span className="ml-1.5 text-xs opacity-75">({f.count})</span>
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <div className="card p-12 text-center">
            <Bell size={48} className="mx-auto mb-4 opacity-30" style={{ color: 'var(--text-muted)' }} />
            <p className="text-lg font-semibold mb-2" style={{ color: 'var(--text-secondary)' }}>
              No notifications
            </p>
            <p style={{ color: 'var(--text-muted)' }}>
              {filter === 'unread' ? "You're all caught up!" : 'Check back later for updates'}
            </p>
          </div>
        ) : (
          filteredNotifications.map(notification => {
            const { icon: Icon, color } = getNotificationIcon(notification.type);
            return (
              <div
                key={notification.id}
                className={`card p-4 cursor-pointer transition-all duration-200 ${!notification.read ? 'border-l-4' : ''}`}
                style={!notification.read ? { borderLeftColor: 'var(--accent-purple)' } : {}}
                onClick={() => handleNotificationClick(notification)}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div 
                    className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br ${color}`}
                  >
                    <Icon size={20} className="text-white" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-1">
                      <h3 className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {notification.title}
                      </h3>
                      {!notification.read && (
                        <div 
                          className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5"
                          style={{ background: 'var(--accent-purple)', boxShadow: '0 0 8px var(--accent-purple)' }}
                        />
                      )}
                    </div>
                    <p className="text-sm mb-2" style={{ color: 'var(--text-secondary)' }}>
                      {notification.message}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {new Date(notification.created_at).toLocaleString()}
                      </p>
                      <div className="flex items-center gap-2">
                        {!notification.read && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMarkAsRead(notification.id);
                            }}
                            className="p-1.5 rounded-lg transition-colors"
                            style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--accent-green)' }}
                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(16,185,129,0.2)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'rgba(16,185,129,0.1)'}
                            title="Mark as read"
                          >
                            <Check size={14} />
                          </button>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(notification.id);
                          }}
                          className="p-1.5 rounded-lg transition-colors"
                          style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444' }}
                          onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.2)'}
                          onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
                          title="Delete"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
