'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, TrendingUp, Music, Users, Play, X, BadgeCheck } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/lib/store';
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
  const [searchQuery, setSearchQuery, isFocused, setIsFocused] = useState('');
  const [users, setUsers] = useState<User[]>([]);
  const [sounds, setSounds] = useState<Sound[]>([]);
  const [videos, setVideos] = useState<Video[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [followStates, setFollowStates] = useState<Record<string, boolean>>({});
  const { setCurrentTab } = useAppStore();

  useEffect(() => {
    // Fetch trending sounds and suggested users on mount
    fetchTrendingData();
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) {
      const debounceTimer = setTimeout(() => {
        searchContent();
      }, 300);
      return () => clearTimeout(debounceTimer);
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

  const handleFollow = async (targetUserId: string) => {
    try {
      const response = await fetch('/api/follow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          followerId: userId,
          followingId: targetUserId,
        }),
      });
      const data = await response.json();
      setFollowStates(prev => ({
        ...prev,
        [targetUserId]: data.following
      }));
    } catch (error) {
      console.error('Failed to toggle follow:', error);
    }
  };

  const handleHashtagClick = (tag: string) => {
    setSearchQuery(`#${tag}`);
  };

  const handleUserClick = (username: string) => {
    // Could navigate to user profile - for now just search
    setSearchQuery(username);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setUsers([]);
    setSounds([]);
    setVideos([]);
  };

  return (
    <div className="h-full bg-vp-bg overflow-y-auto">
      <div className="pt-14 pb-16">
        {/* Search Input */}
        <div className="sticky top-0 z-10 bg-vp-bg px-4 py-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-vp-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search users, videos, sounds..."
              className="w-full bg-vp-surface border border-vp-border rounded-full py-2.5 pl-10 pr-10 text-vp-text placeholder:text-vp-text-muted focus:outline-none focus:ring-2 focus:ring-vp-primary focus:border-transparent"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-vp-text-muted hover:text-vp-text"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Loading State */}
        {isSearching && (
          <div className="flex items-center justify-center py-8">
            <div className="w-8 h-8 border-2 border-vp-border border-t-vp-primary rounded-full animate-spin" />
          </div>
        )}

        {/* Search Results or Trending */}
        {!isSearching && (
          searchQuery.trim() ? (
            <div className="px-4 space-y-6">
              {/* Users */}
              {users.length > 0 && (
                <section>
                  <h3 className="text-vp-text font-medium mb-3">Users</h3>
                  <div className="space-y-3">
                    {users.map(user => (
                      <motion.div
                        key={user.id}
                        whileHover={{ backgroundColor: 'rgba(var(--vp-surface), 0.5)' }}
                        className="flex items-center gap-3 p-2 rounded-lg cursor-pointer"
                        onClick={() => handleUserClick(user.username)}
                      >
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={user.avatar || undefined} />
                          <AvatarFallback className="vp-gradient text-white">
                            {user.displayName[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-1">
                            <p className="text-vp-text font-medium">{user.displayName}</p>
                            {user.verified && <BadgeCheck className="w-4 h-4 text-vp-secondary fill-vp-secondary" />}
                          </div>
                          <p className="text-vp-text-muted text-sm">@{user.username}</p>
                        </div>
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleFollow(user.id);
                          }}
                          className={cn(
                            'min-w-24',
                            followStates[user.id] || user.isFollowing
                              ? 'bg-vp-surface text-vp-text hover:bg-vp-surface/80'
                              : 'bg-vp-primary text-white hover:bg-vp-primary-hover'
                          )}
                        >
                          {followStates[user.id] !== undefined
                            ? (followStates[user.id] ? 'Following' : 'Follow')
                            : (user.isFollowing ? 'Following' : 'Follow')}
                        </Button>
                      </motion.div>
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
                      <motion.div
                        key={video.id}
                        whileHover={{ scale: 1.02 }}
                        className="aspect-[9/12] bg-vp-surface rounded overflow-hidden relative cursor-pointer"
                      >
                        {video.thumbnailUrl ? (
                          <img src={video.thumbnailUrl} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-vp-surface to-vp-bg">
                            <Play className="w-8 h-8 text-vp-text-muted" />
                          </div>
                        )}
                        <div className="absolute bottom-1 left-1 right-1 text-vp-text text-xs line-clamp-1">
                          {video.caption?.slice(0, 20)}...
                        </div>
                      </motion.div>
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
                      <motion.div
                        key={sound.id}
                        whileHover={{ x: 4 }}
                        className="flex items-center gap-3 cursor-pointer p-2 rounded-lg hover:bg-vp-surface/50"
                      >
                        <div className="w-12 h-12 vp-gradient rounded flex items-center justify-center">
                          <Music className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-vp-text font-medium">{sound.name}</p>
                          <p className="text-vp-text-muted text-sm">{sound.artist}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </section>
              )}

              {users.length === 0 && videos.length === 0 && sounds.length === 0 && (
                <div className="text-center py-12 text-vp-text-muted">
                  <Search className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No results found for "{searchQuery}"</p>
                  <p className="text-sm mt-1">Try a different search term</p>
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
                      onClick={() => handleHashtagClick(item.tag)}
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
                    {['Viral Beat', 'Dance Mix', 'Trending Song', 'Popular Sound', 'Hot Track'].map((name, i) => (
                      <motion.div
                        key={i}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-shrink-0 w-32 cursor-pointer"
                        onClick={() => setSearchQuery(name)}
                      >
                        <div className="w-32 h-32 vp-gradient rounded-lg flex items-center justify-center mb-2">
                          <Music className="w-10 h-10 text-white" />
                        </div>
                        <p className="text-vp-text text-sm font-medium truncate">{name}</p>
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
                      onClick={() => handleUserClick(username)}
                    >
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="vp-gradient text-white">
                          {username[0].toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-vp-text font-medium">{username.replace('_', ' ')}</p>
                        <p className="text-vp-text-muted text-sm">@{username}</p>
                      </div>
                      <Button
                        variant="outline"
                        className="border-vp-border text-vp-text hover:bg-vp-surface hover:text-vp-text"
                      >
                        Follow
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </section>
            </div>
          )
        )}
      </div>
    </div>
  );
}
