'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MessageCircle, 
  Heart, 
  UserPlus, 
  AtSign, 
  Bell,
  ChevronRight
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention';
  user: {
    username: string;
    displayName: string;
    avatar?: string;
  };
  content?: string;
  time: string;
  isRead: boolean;
}

const sampleNotifications: Notification[] = [
  {
    id: '1',
    type: 'like',
    user: { username: 'dancequeen', displayName: 'Sarah Dance' },
    content: 'liked your video',
    time: '2m',
    isRead: false,
  },
  {
    id: '2',
    type: 'follow',
    user: { username: 'comedyking', displayName: 'Mike Laughs' },
    content: 'started following you',
    time: '15m',
    isRead: false,
  },
  {
    id: '3',
    type: 'comment',
    user: { username: 'foodie_adventures', displayName: 'Chef Alex' },
    content: 'commented: "This is amazing! 🔥"',
    time: '1h',
    isRead: true,
  },
  {
    id: '4',
    type: 'mention',
    user: { username: 'fitness_journey', displayName: 'Jake Strong' },
    content: 'mentioned you in a comment',
    time: '3h',
    isRead: true,
  },
  {
    id: '5',
    type: 'like',
    user: { username: 'tech_guru', displayName: 'Tech Expert' },
    content: 'liked your comment',
    time: '5h',
    isRead: true,
  },
  {
    id: '6',
    type: 'follow',
    user: { username: 'travel_with_me', displayName: 'Wanderlust Emma' },
    content: 'started following you',
    time: '1d',
    isRead: true,
  },
];

const sampleMessages = [
  {
    id: '1',
    user: { username: 'dancequeen', displayName: 'Sarah Dance' },
    message: 'Hey! Love your content 💕',
    time: '2h',
    unread: 2,
  },
  {
    id: '2',
    user: { username: 'comedyking', displayName: 'Mike Laughs' },
    message: 'Collab soon?',
    time: '1d',
    unread: 0,
  },
  {
    id: '3',
    user: { username: 'foodie_adventures', displayName: 'Chef Alex' },
    message: 'Thanks for the follow!',
    time: '3d',
    unread: 0,
  },
];

export function InboxPage() {
  const [activeTab, setActiveTab] = useState('activity');
  const [notifications, setNotifications] = useState<Notification[]>(sampleNotifications);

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
              <span className="absolute top-2 right-1/4 w-2 h-2 bg-vp-primary rounded-full" />
            </TabsTrigger>
          </TabsList>

          <TabsContent value="activity" className="mt-0">
            <div className="divide-y divide-vp-border">
              {notifications.map((notification) => (
                <motion.div
                  key={notification.id}
                  whileHover={{ backgroundColor: 'rgba(var(--vp-surface), 0.5)' }}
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
                      <span className="text-vp-text-muted">{notification.content}</span>
                    </p>
                    <p className="text-vp-text-muted text-xs mt-0.5">{notification.time}</p>
                  </div>

                  {!notification.isRead && (
                    <div className="w-2 h-2 bg-vp-primary rounded-full" />
                  )}
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="messages" className="mt-0">
            {/* New Message Banner */}
            <div className="p-4">
              <div className="vp-gradient rounded-lg p-4 flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">New to the platform?</p>
                  <p className="text-white/80 text-sm">Start chatting with friends!</p>
                </div>
                <ChevronRight className="w-5 h-5 text-white" />
              </div>
            </div>

            {/* Message List */}
            <div className="divide-y divide-vp-border">
              {sampleMessages.map((message) => (
                <motion.div
                  key={message.id}
                  whileHover={{ backgroundColor: 'rgba(var(--vp-surface), 0.5)' }}
                  className="flex items-center gap-3 p-4 cursor-pointer"
                >
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="vp-gradient text-white">
                      {message.user.displayName[0]}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-vp-text font-medium">{message.user.displayName}</p>
                    <p className="text-vp-text-muted text-sm truncate">{message.message}</p>
                  </div>

                  <div className="text-right">
                    <p className="text-vp-text-muted text-xs">{message.time}</p>
                    {message.unread > 0 && (
                      <div className="w-5 h-5 bg-vp-primary rounded-full flex items-center justify-center mt-1 ml-auto">
                        <span className="text-white text-xs">{message.unread}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
