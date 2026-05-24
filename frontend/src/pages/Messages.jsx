import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Send, User, Search } from 'lucide-react';
import { messagesApi } from '../lib/api';

export function Messages() {
  const { profile } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConversations();
  }, [profile]);

  useEffect(() => {
    if (selectedConversation) {
      loadMessages(selectedConversation);
    }
  }, [selectedConversation]);

  const loadConversations = async () => {
    if (!profile) return;

    try {
      const { conversations } = await messagesApi.getConversations(profile.id);

      const conversationMap = new Map();

      conversations.forEach((msg) => {
        const otherUser = msg.sender_id === profile.id ? msg.recipient_id : msg.sender_id;
        const otherUserData = msg.sender_id === profile.id ? msg.recipient_id : msg.sender_id;
        const userId = otherUser;

        if (!conversationMap.has(userId)) {
          conversationMap.set(userId, {
            userId,
            userName: otherUserData?.full_name || 'User',
            userAvatar: otherUserData?.avatar_url || null,
            lastMessage: msg.content,
            lastMessageTime: msg.created_at,
            unreadCount: 0,
          });
        }

        if (msg.recipient_id === profile.id && !msg.read) {
          const conv = conversationMap.get(userId);
          conv.unreadCount += 1;
        }
      });

      setConversations(Array.from(conversationMap.values()));
    } catch (error) {
      console.error('Error loading conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async (userId) => {
    if (!profile) return;

    try {
      const { messages } = await messagesApi.getMessages(profile.id, userId);
      setMessages(messages);

      await messagesApi.markAsRead(userId, profile.id);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !profile || !selectedConversation) return;

    try {
      await messagesApi.createMessage({
        sender_id: profile.id,
        recipient_id: selectedConversation,
        content: newMessage,
      });

      setNewMessage('');
      await loadMessages(selectedConversation);
      await loadConversations();
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2" style={{ borderColor: '#7c3aed' }}></div>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-12rem)]">
      <h1 className="text-3xl font-bold mb-6" style={{ color: '#ffffff' }}>Messages</h1>

      <div className="rounded-xl h-full flex overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
        {/* Sidebar */}
        <div className="w-80 flex flex-col" style={{ borderRight: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="p-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2" size={16} style={{ color: '#64748b' }} />
              <input
                type="text"
                placeholder="Search conversations..."
                className="input-field pl-9 py-2 text-sm"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {conversations.length === 0 ? (
              <div className="p-8 text-center">
                <User className="mx-auto mb-3" size={48} style={{ color: '#475569' }} />
                <p style={{ color: '#64748b' }}>No conversations yet</p>
              </div>
            ) : (
              conversations.map((conv) => (
                <button
                  key={conv.userId}
                  onClick={() => setSelectedConversation(conv.userId)}
                  className="w-full p-4 flex items-start gap-3 transition-colors duration-200 text-left"
                  style={{
                    borderBottom: '1px solid rgba(255,255,255,0.04)',
                    background: selectedConversation === conv.userId
                      ? 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(6,182,212,0.08))'
                      : 'transparent',
                  }}
                  onMouseEnter={e => {
                    if (selectedConversation !== conv.userId)
                      e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                  }}
                  onMouseLeave={e => {
                    if (selectedConversation !== conv.userId)
                      e.currentTarget.style.background = 'transparent';
                  }}
                >
                  {conv.userAvatar ? (
                    <img src={conv.userAvatar} alt="" className="w-12 h-12 rounded-full flex-shrink-0" />
                  ) : (
                    <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: 'var(--gradient-brand)' }}>
                      <User size={20} className="text-white" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold truncate" style={{ color: '#ffffff' }}>{conv.userName}</h3>
                      {conv.unreadCount > 0 && (
                        <span className="w-5 h-5 text-white text-xs rounded-full flex items-center justify-center flex-shrink-0" style={{ background: '#7c3aed' }}>
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                    <p className="text-sm truncate" style={{ color: '#64748b' }}>{conv.lastMessage}</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Message Area */}
        <div className="flex-1 flex flex-col">
          {selectedConversation ? (
            <>
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender_id === profile?.id ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className="max-w-md px-4 py-3 rounded-xl"
                      style={
                        msg.sender_id === profile?.id
                          ? { background: 'linear-gradient(135deg, #7c3aed, #06b6d4)', color: '#ffffff' }
                          : { background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.08)', color: '#cbd5e1' }
                      }
                    >
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                      <p
                        className="text-xs mt-1"
                        style={{ color: msg.sender_id === profile?.id ? 'rgba(255,255,255,0.65)' : '#64748b' }}
                      >
                        {new Date(msg.created_at).toLocaleTimeString('en-US', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendMessage} className="p-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="input-field flex-1"
                  />
                  <button
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="btn-primary px-4 py-3"
                  >
                    <Send size={20} />
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <User className="mx-auto mb-3" size={64} style={{ color: '#334155' }} />
                <p style={{ color: '#64748b' }}>Select a conversation to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
