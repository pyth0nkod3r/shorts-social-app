'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Settings, Grid3X3, Heart, Bookmark, Lock } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import type { User, Video } from '@/types';

interface ProfilePageProps {
  userId: string;
  currentUserId: string;
}

function formatCount(count: number): string {
  if (count >= 1000000) {
    return (count / 1000000).toFixed(1) + 'M';
  }
  if (count >= 1000) {
    return (count / 1000).toFixed(1) + 'K';
  }
  return count.toString();
}

export function ProfilePage({ userId, currentUserId }: ProfilePageProps) {
  const [user, setUser] = useState<User | null>(null);
  const [videos, setVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('videos');

  const isOwnProfile = userId === currentUserId;

  useEffect(() => {
    fetchUserData();
  }, [userId]);

  const fetchUserData = async () => {
    setIsLoading(true);
    try {
      const [userRes, videosRes] = await Promise.all([
        fetch(`/api/users/${userId}?currentUserId=${currentUserId}`),
        fetch(`/api/users/${userId}/videos?currentUserId=${currentUserId}&type=videos`),
      ]);
      
      const userData = await userRes.json();
      const videosData = await videosRes.json();
      
      setUser(userData.user);
      setVideos(videosData.videos || []);
    } catch (error) {
      console.error('Failed to fetch user data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFollow = async () => {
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
      
      if (user) {
        setUser({
          ...user,
          isFollowing: data.following,
          followerCount: data.following ? user.followerCount + 1 : user.followerCount - 1,
        });
      }
    } catch (error) {
      console.error('Failed to toggle follow:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="w-8 h-8 border-2 border-vp-border border-t-vp-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center h-full text-vp-text-muted">
        User not found
      </div>
    );
  }

  return (
    <div className="h-full bg-vp-bg overflow-y-auto">
      <div className="max-w-lg mx-auto px-4 pt-14 pb-16">
        {/* Profile Header */}
        <div className="flex flex-col items-center py-6">
          <Avatar className="w-24 h-24 border-2 border-vp-border">
            <AvatarImage src={user.avatar || undefined} />
            <AvatarFallback className="vp-gradient text-white text-2xl">
              {user.displayName[0]}
            </AvatarFallback>
          </Avatar>

          <div className="flex items-center gap-1 mt-3">
            <h1 className="text-vp-text font-bold text-lg">{user.displayName}</h1>
            {user.verified && <BadgeCheck className="w-5 h-5 text-vp-secondary fill-vp-secondary" />}
          </div>
          
          <p className="text-vp-text-muted text-sm">@{user.username}</p>

          {/* Stats */}
          <div className="flex items-center gap-8 mt-4">
            <div className="text-center">
              <p className="text-vp-text font-bold text-lg">{formatCount(user.followingCount)}</p>
              <p className="text-vp-text-muted text-xs">Following</p>
            </div>
            <div className="text-center">
              <p className="text-vp-text font-bold text-lg">{formatCount(user.followerCount)}</p>
              <p className="text-vp-text-muted text-xs">Followers</p>
            </div>
            <div className="text-center">
              <p className="text-vp-text font-bold text-lg">{formatCount(user.likeCount)}</p>
              <p className="text-vp-text-muted text-xs">Likes</p>
            </div>
          </div>

          {/* Bio */}
          {user.bio && (
            <p className="text-vp-text-muted text-sm text-center mt-4 max-w-xs">
              {user.bio}
            </p>
          )}

          {/* Action Buttons */}
          <div className="flex items-center gap-3 mt-4">
            {isOwnProfile ? (
              <>
                <Button
                  variant="outline"
                  className="bg-transparent border-vp-border text-vp-text hover:bg-vp-surface"
                >
                  Edit profile
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="bg-transparent border-vp-border text-vp-text hover:bg-vp-surface"
                >
                  <Settings className="w-4 h-4" />
                </Button>
              </>
            ) : (
              <>
                <Button
                  onClick={handleFollow}
                  className={cn(
                    'min-w-32',
                    user.isFollowing
                      ? 'bg-vp-surface text-vp-text hover:bg-vp-surface/80'
                      : 'bg-vp-primary text-white hover:bg-vp-primary-hover'
                  )}
                >
                  {user.isFollowing ? 'Following' : 'Follow'}
                </Button>
                <Button
                  variant="outline"
                  className="bg-transparent border-vp-border text-vp-text hover:bg-vp-surface"
                >
                  Message
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
          <TabsList className="w-full bg-transparent border-b border-vp-border rounded-none h-auto p-0">
            <TabsTrigger
              value="videos"
              className="flex-1 bg-transparent data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-vp-primary text-vp-text-muted data-[state=active]:text-vp-text rounded-none py-3"
            >
              <Grid3X3 className="w-5 h-5" />
            </TabsTrigger>
            <TabsTrigger
              value="liked"
              className="flex-1 bg-transparent data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-vp-primary text-vp-text-muted data-[state=active]:text-vp-text rounded-none py-3"
            >
              <Heart className="w-5 h-5" />
            </TabsTrigger>
            {isOwnProfile && (
              <TabsTrigger
                value="saved"
                className="flex-1 bg-transparent data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-vp-primary text-vp-text-muted data-[state=active]:text-vp-text rounded-none py-3"
              >
                <Bookmark className="w-5 h-5" />
              </TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="videos" className="mt-4">
            <div className="grid grid-cols-3 gap-1">
              {videos.map(video => (
                <VideoGridItem key={video.id} video={video} />
              ))}
            </div>
            {videos.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-vp-text-muted">
                <Lock className="w-12 h-12 mb-2" />
                <p>No videos yet</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="liked" className="mt-4">
            <div className="flex flex-col items-center justify-center py-12 text-vp-text-muted">
              <Lock className="w-12 h-12 mb-2" />
              <p>Liked videos are private</p>
            </div>
          </TabsContent>

          {isOwnProfile && (
            <TabsContent value="saved" className="mt-4">
              <div className="flex flex-col items-center justify-center py-12 text-vp-text-muted">
                <Bookmark className="w-12 h-12 mb-2" />
                <p>No saved videos yet</p>
              </div>
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
}

function VideoGridItem({ video }: { video: Video }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="aspect-[9/12] bg-vp-surface rounded overflow-hidden relative cursor-pointer"
    >
      {video.thumbnailUrl ? (
        <img src={video.thumbnailUrl} alt="" className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-vp-surface to-vp-bg flex items-center justify-center">
          <div className="w-8 h-8 bg-vp-border rounded-full" />
        </div>
      )}
      <div className="absolute bottom-1 left-1 flex items-center gap-1 text-vp-text text-xs">
        <Heart className="w-3 h-3" />
        <span>{formatCount(video.likeCount)}</span>
      </div>
    </motion.div>
  );
}
