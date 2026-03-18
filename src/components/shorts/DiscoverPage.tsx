'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, TrendingUp, Music, Users, Play } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import type { User, Video, Sound } from '@/types';

interface DiscoverPageProps {
  userId: string;
}

const trendingHashtags = [
  { tag: 'fyp', count: '145.2B', colorClass: 'from-vp-primary to-vp-accent' },
  { tag: 'viral', count: '89.3B', colorClass: 'from-vp-accent to-vp-secondary' },
  { tag: 'trending', count: '67.8B', colorClass: 'from-vp-secondary to-vp-primary' },
  { tag: 'funny', count: '45.2B', colorClass: 'from-vp-bookmark to-vp-primary' },
  { tag: 'dance', count: '34.1B', colorClass: 'from-vp-accent to-vp-like' },
  { tag: 'comedy', count: '28.9B', colorClass: 'from-vp-secondary to-vp-accent' },
];

export function DiscoverPage({ userId }: DiscoverPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [users, setUsers] = useState<User[]>([]);
  const [sounds, setSounds] = useState<Sound[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    // Fetch trending sounds and suggested users on mount
    fetchTrendingData();
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      searchContent();
    } else {
      setUsers([]);
      setSounds([]);
      setVideos([]);
    }
  }, [searchQuery]);

  const fetchTrendingData = async () => {
    // For now, we'll use sample data
  };

  const searchContent = async () => {
    setIsSearching(true);
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}&type=all`);
      const data = await response.json();
      setUsers(data.users || []);
      setSounds(data.sounds || []);
      setVideos(data.videos || []);
    } catch (error) {
      console.error('Search failed:', error);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="h-full bg-vp-bg overflow-y-auto">
      <div className="pt-14 pb-16">
        {/* Search Results or Trending */}
        {searchQuery.trim() ? (
          <div className="px-4 space-y-6">
            {/* Users */}
            {users.length > 0 && (
              <section>
                <h3 className="text-vp-text font-medium mb-3">Users</h3>
                <div className="space-y-3">
                  {users.map(user => (
                    <div key={user.id} className="flex items-center gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={user.avatar || undefined} />
                        <AvatarFallback className="vp-gradient text-white">
                          {user.displayName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-vp-text font-medium">{user.displayName}</p>
                        <p className="text-vp-text-muted text-sm">@{user.username}</p>
                      </div>
                      <button className="px-4 py-1.5 bg-vp-primary text-white text-sm font-medium rounded">
                        Follow
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Videos */}
            {videos.length > 0 && (
              <section>
                <h3 className="text-vp-text font-medium mb-3">Videos</h3>
                <div className="grid grid-cols-3 gap-1">
                  {videos.slice(0, 9).map(video => (
                    <div key={video.id} className="aspect-[9/12] bg-vp-surface rounded overflow-hidden relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Play className="w-8 h-8 text-vp-text-muted" />
                      </div>
                      <div className="absolute bottom-1 left-1 text-vp-text text-xs line-clamp-1">
                        {video.caption?.slice(0, 20)}...
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Sounds */}
            {sounds.length > 0 && (
              <section>
                <h3 className="text-vp-text font-medium mb-3">Sounds</h3>
                <div className="space-y-3">
                  {sounds.map(sound => (
                    <div key={sound.id} className="flex items-center gap-3">
                      <div className="w-12 h-12 vp-gradient rounded flex items-center justify-center">
                        <Music className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-vp-text font-medium">{sound.name}</p>
                        <p className="text-vp-text-muted text-sm">{sound.artist}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {users.length === 0 && videos.length === 0 && sounds.length === 0 && !isSearching && (
              <div className="text-center py-12 text-vp-text-muted">
                <p>No results found for "{searchQuery}"</p>
              </div>
            )}
          </div>
        ) : (
          <div className="px-4 space-y-6">
            {/* Trending Hashtags */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-vp-primary" />
                <h2 className="text-vp-text font-bold text-lg">Trending Hashtags</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {trendingHashtags.map((item) => (
                  <motion.button
                    key={item.tag}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={cn(
                      'p-4 rounded-lg bg-gradient-to-r',
                      item.colorClass,
                      'text-white text-left'
                    )}
                  >
                    <p className="font-bold text-lg">#{item.tag}</p>
                    <p className="text-white/80 text-sm">{item.count} views</p>
                  </motion.button>
                ))}
              </div>
            </section>

            {/* Trending Sounds */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Music className="w-5 h-5 text-vp-secondary" />
                <h2 className="text-vp-text font-bold text-lg">Trending Sounds</h2>
              </div>
              <ScrollArea className="w-full">
                <div className="flex gap-4 pb-2">
                  {[1, 2, 3, 4, 5].map(i => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.05 }}
                      className="flex-shrink-0 w-32"
                    >
                      <div className="w-32 h-32 vp-gradient rounded-lg flex items-center justify-center mb-2">
                        <Music className="w-10 h-10 text-white" />
                      </div>
                      <p className="text-vp-text text-sm font-medium truncate">Trending Sound #{i}</p>
                      <p className="text-vp-text-muted text-xs">Artist Name</p>
                    </motion.div>
                  ))}
                </div>
              </ScrollArea>
            </section>

            {/* Suggested Users */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-vp-bookmark" />
                <h2 className="text-vp-text font-bold text-lg">Suggested Accounts</h2>
              </div>
              <div className="space-y-4">
                {['dancequeen', 'comedyking', 'foodie_adventures', 'fitness_journey'].map((username, i) => (
                  <motion.div
                    key={username}
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-3 cursor-pointer"
                  >
                    <Avatar className="w-12 h-12">
                      <AvatarFallback className="vp-gradient text-white">
                        {username[0].toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-vp-text font-medium">{username}</p>
                      <p className="text-vp-text-muted text-sm">@{username}</p>
                    </div>
                    <button className="px-4 py-1.5 border border-vp-border text-vp-text text-sm font-medium rounded hover:bg-vp-surface transition-colors">
                      Follow
                    </button>
                  </motion.div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
