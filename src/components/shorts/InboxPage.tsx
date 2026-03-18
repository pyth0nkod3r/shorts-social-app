'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageCircle, 
  Heart, 
  UserPlus, 
  AtSign, 
  Bell,
  ChevronRight,
  ChevronLeft,
  Send,
  X,
  BadgeCheck
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/lib/store';

interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention';
  user: {
    id: string;
    username: string;
    displayName: string;
    avatar?: string;
    verified?: boolean;
  };
  content?: string;
  time: string;
  isRead: boolean;
  videoId?: string;
}

interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  time: string;
}

interface Chat {
  id: string;
  user: {
    id: string;
    username: string;
    displayName: string;
    avatar?: string;
    verified?: boolean;
  };
  lastMessage: string;
  time: string;
  unread: number;
  messages?: ChatMessage[];
}

const sampleNotifications: Notification[] = [
  {
    id: '1',
    type: 'like',
    user: { id: 'user_2', username: 'dancequeen', displayName: 'Sarah Dance', verified: true },
    content: 'liked your video',
    time: '2m',
    isRead: false,
    videoId: 'video_1',
  },
  {
    id: '2',
    type: 'follow',
    user: { id: 'user_3', username: 'comedyking', displayName: 'Mike Laughs' },
    content: 'started following you',
    time: '15m',
    isRead: false,
  },
  {
    id: '3',
    type: 'comment',
    user: { id: 'user_4', username: 'foodie_adventures', displayName: 'Chef Alex', verified: true },
    content: 'commented: "This is amazing! 🔥"',
    time: '1h',
    isRead: true,
    videoId: 'video_2',
  },
  {
    id: '4',
    type: 'mention',
    user: { id: 'user_5', username: 'fitness_journey', displayName: 'Jake Strong' },
    content: 'mentioned you in a comment',
    time: '3h',
    isRead: true,
    videoId: 'video_3',
  },
  {
    id: '5',
    type: 'like',
    user: { id: 'user_6', username: 'tech_guru', displayName: 'Tech Expert', verified: true },
    content: 'liked your comment',
    time: '5h',
    isRead: true,
  },
  {
    id: '6',
    type: 'follow',
    user: { id: 'user_7', username: 'travel_with_me', displayName: 'Wanderlust Emma' },
    content: 'started following you',
    time: '1d',
    isRead: true,
  },
];

const sampleChats: Chat[] = [
  {
    id: '1',
    user: { id: 'user_2', username: 'dancequeen', displayName: 'Sarah Dance', verified: true },
    lastMessage: 'Hey! Love your content 💕',
    time: '2h',
    unread: 2,
    messages: [
      { id: 'm1', senderId: 'user_2', text: 'Hey! Love your content 💕', time: '2h ago' },
      { id: 'm2', senderId: 'user_1', text: 'Thank you so much! 🙏', time: '1h ago' },
      { id: 'm3', senderId: 'user_2', text: 'Would love to collab sometime!', time: '30m ago' },
    ],
  },
  {
    id: '2',
    user: { id: 'user_3', username: 'comedyking', displayName: 'Mike Laughs' },
    lastMessage: 'Collab soon?',
    time: '1d',
    unread: 0,
    messages: [
      { id: 'm1', senderId: 'user_3', text: 'Collab soon?', time: '1d ago' },
    ],
  },
  {
    id: '3',
    user: { id: 'user_4', username: 'foodie_adventures', displayName: 'Chef Alex', verified: true },
    lastMessage: 'Thanks for the follow!',
    time: '3d',
    unread: 0,
    messages: [
      { id: 'm1', senderId: 'user_4', text: 'Thanks for the follow!', time: '3d ago' },
    ],
  },
];

export function InboxPage() {
  const [activeTab, setActiveTab] = useState('activity');
  const [notifications, setNotifications] = useState<Notification[]>(sampleNotifications);
  const [chats, setChats] = useState<Chat[]>(sampleChats);
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [followStates, setFollowStates] = useState<Record<string, boolean>>({});
  const { currentUserId } = useAppStore();

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'like':
        return <Heart className="w-5 h-5 text-vp-like" />;
      case 'comment':
        return <MessageCircle className="w-5 h-5 text-vp-secondary" />;
      case 'follow':
        return <UserPlus className="w-5 h-5 text-vp-accent" />;
      case 'mention':
        return <AtSign className="w-5 h-5 text-vp-bookmark" />;
      default:
        return <Bell className="w-5 h-5 text-vp-text" />;
    }
  };

  const handleNotificationClick = (notification: Notification) => {
    // Mark as read
    setNotifications(prev =>
      prev.map(n =>
        n.id === notification.id ? { ...n, isRead: true } : n
      )
    );

    // Could navigate to video or profile based on notification type
    console.log('Notification clicked:', notification);
  };

  const handleFollow = async (userId: string) => {
    try {
      const response = await fetch('/api/follow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          followerId: currentUserId,
          followingId: userId,
        }),
      });
      const data = await response.json();
      setFollowStates(prev => ({
        ...prev,
        [userId]: data.following
      }));
    } catch (error) {
      console.error('Failed to toggle follow:', error);
    }
  };

  const handleChatSelect = (chat: Chat) => {
    setSelectedChat(chat);
    // Mark messages as read
    setChats(prev =>
      prev.map(c =>
        c.id === chat.id ? { ...c, unread: 0 } : c
      )
    );
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedChat) return;

    const newMsg: ChatMessage = {
      id: `m${Date.now()}`,
      senderId: currentUserId || 'user_1',
      text: newMessage,
      time: 'now',
    };

    setChats(prev =>
      prev.map(c =>
        c.id === selectedChat.id
          ? {
              ...c,
              messages: [...(c.messages || []), newMsg],
              lastMessage: newMessage,
              time: 'now',
            }
          : c
      )
    );

    setSelectedChat(prev =>
      prev
        ? {
            ...prev,
            messages: [...(prev.messages || []), newMsg],
          }
        : null
    );

    setNewMessage('');
  };

  // Chat View
  if (selectedChat) {
    return (
      <div className="h-full bg-vp-bg flex flex-col">
        {/* Chat Header */}
        <div className="flex items-center gap-3 p-4 border-b border-vp-border">
          <button
            onClick={() => setSelectedChat(null)}
            className="text-vp-text hover:text-vp-primary"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <Avatar className="w-10 h-10">
            <AvatarFallback className="vp-gradient text-white">
              {selectedChat.user.displayName[0]}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-1">
              <p className="text-vp-text font-medium">{selectedChat.user.displayName}</p>
              {selectedChat.user.verified && (
                <BadgeCheck className="w-4 h-4 text-vp-secondary fill-vp-secondary" />
              )}
            </div>
            <p className="text-vp-text-muted text-sm">@{selectedChat.user.username}</p>
          </div>
          <button className="text-vp-text-muted hover:text-vp-text">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {selectedChat.messages?.map(message => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                'flex',
                message.senderId === currentUserId ? 'justify-end' : 'justify-start'
              )}
            >
              <div
                className={cn(
                  'max-w-[75%] rounded-2xl px-4 py-2',
                  message.senderId === currentUserId
                    ? 'bg-vp-primary text-white rounded-br-sm'
                    : 'bg-vp-surface text-vp-text rounded-bl-sm'
                )}
              >
                <p>{message.text}</p>
                <p
                  className={cn(
                    'text-xs mt-1',
                    message.senderId === currentUserId
                      ? 'text-white/70'
                      : 'text-vp-text-muted'
                  )}
                >
                  {message.time}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-vp-border">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={newMessage}
              onChange={e => setNewMessage(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
              placeholder="Send a message..."
              className="flex-1 bg-vp-surface border border-vp-border rounded-full py-2.5 px-4 text-vp-text placeholder:text-vp-text-muted focus:outline-none focus:ring-2 focus:ring-vp-primary"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              className="w-10 h-10 rounded-full bg-vp-primary hover:bg-vp-primary-hover disabled:opacity-50"
            >
              <Send className="w-5 h-5 text-white" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-vp-bg overflow-y-auto">
      <div className="pt-14 pb-16 max-w-lg mx-auto">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full bg-transparent border-b border-vp-border rounded-none h-auto p-0">
            <TabsTrigger
              value="activity"
              className="flex-1 bg-transparent data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-vp-primary text-vp-text-muted data-[state=active]:text-vp-text rounded-none py-3"
            >
              Activity
            </TabsTrigger>
            <TabsTrigger
              value="messages"
              className="flex-1 bg-transparent data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-vp-primary text-vp-text-muted data-[state=active]:text-vp-text rounded-none py-3 relative"
            >
              Messages
              {chats.some(c => c.unread > 0) && (
                <span className="absolute top-2 right-1/4 w-2 h-2 bg-vp-primary rounded-full" />
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="activity" className="mt-0">
            <div className="divide-y divide-vp-border">
              {notifications.map((notification) => (
                <motion.div
                  key={notification.id}
                  whileHover={{ backgroundColor: 'rgba(var(--vp-surface), 0.5)' }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => handleNotificationClick(notification)}
                  className={cn(
                    'flex items-center gap-3 p-4 cursor-pointer',
                    !notification.isRead && 'bg-vp-surface/30'
                  )}
                >
                  <div className="relative">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="vp-gradient text-white">
                        {notification.user.displayName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-vp-bg rounded-full flex items-center justify-center">
                      {getNotificationIcon(notification.type)}
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-vp-text text-sm">
                      <span className="font-medium">{notification.user.displayName}</span>{' '}
                      {notification.user.verified && (
                        <BadgeCheck className="w-4 h-4 text-vp-secondary fill-vp-secondary inline ml-1" />
                      )}
                      <span className="text-vp-text-muted">{notification.content}</span>
                    </p>
                    <p className="text-vp-text-muted text-xs mt-0.5">{notification.time}</p>
                  </div>

                  {notification.type === 'follow' && (
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleFollow(notification.user.id);
                      }}
                      className={cn(
                        'min-w-24',
                        followStates[notification.user.id]
                          ? 'bg-vp-surface text-vp-text hover:bg-vp-surface/80'
                          : 'bg-vp-primary text-white hover:bg-vp-primary-hover'
                      )}
                    >
                      {followStates[notification.user.id] ? 'Following' : 'Follow back'}
                    </Button>
                  )}

                  {!notification.isRead && notification.type !== 'follow' && (
                    <div className="w-2 h-2 bg-vp-primary rounded-full" />
                  )}
                </motion.div>
              ))}
            </div>

            {notifications.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-vp-text-muted">
                <Bell className="w-12 h-12 mb-2 opacity-50" />
                <p>No notifications yet</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="messages" className="mt-0">
            {/* New Message Banner */}
            <div className="p-4">
              <motion.div
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="vp-gradient rounded-lg p-4 flex items-center justify-between cursor-pointer"
              >
                <div>
                  <p className="text-white font-medium">New to the platform?</p>
                  <p className="text-white/80 text-sm">Start chatting with friends!</p>
                </div>
                <ChevronRight className="w-5 h-5 text-white" />
              </motion.div>
            </div>

            {/* Message List */}
            <div className="divide-y divide-vp-border">
              {chats.map((chat) => (
                <motion.div
                  key={chat.id}
                  whileHover={{ backgroundColor: 'rgba(var(--vp-surface), 0.5)' }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => handleChatSelect(chat)}
                  className="flex items-center gap-3 p-4 cursor-pointer"
                >
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="vp-gradient text-white">
                      {chat.user.displayName[0]}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1">
                      <p className="text-vp-text font-medium">{chat.user.displayName}</p>
                      {chat.user.verified && (
                        <BadgeCheck className="w-4 h-4 text-vp-secondary fill-vp-secondary" />
                      )}
                    </div>
                    <p className="text-vp-text-muted text-sm truncate">{chat.lastMessage}</p>
                  </div>

                  <div className="text-right">
                    <p className="text-vp-text-muted text-xs">{chat.time}</p>
                    {chat.unread > 0 && (
                      <div className="w-5 h-5 bg-vp-primary rounded-full flex items-center justify-center mt-1 ml-auto">
                        <span className="text-white text-xs">{chat.unread}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {chats.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-vp-text-muted">
                <MessageCircle className="w-12 h-12 mb-2 opacity-50" />
                <p>No messages yet</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
