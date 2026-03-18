'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BadgeCheck, Settings, Grid3X3, Heart, Bookmark, Lock, Play, MessageCircle, Share2, X, Camera, Check } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/lib/store';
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
  const [likedVideos, setLikedVideos] = useState<Video[]>([]);
  const [savedVideos, setSavedVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('videos');
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showShareSheet, setShowShareSheet] = useState(false);
  const [editForm, setEditForm] = useState({ displayName: '', bio: '' });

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
      setEditForm({
        displayName: userData.user?.displayName || '',
        bio: userData.user?.bio || '',
      });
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

  const handleEditProfile = async () => {
    // Update profile logic
    if (user) {
      setUser({
        ...user,
        displayName: editForm.displayName,
        bio: editForm.bio,
      });
    }
    setShowEditModal(false);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${user?.displayName} on Shorts`,
        text: user?.bio || `Check out ${user?.displayName}'s profile`,
        url: window.location.href,
      });
    } else {
      setShowShareSheet(true);
    }
  };

  const handleMessage = () => {
    // Navigate to inbox with this user's chat
    const { setCurrentTab } = useAppStore.getState();
    setCurrentTab('inbox');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-3 border-vp-text-muted/30 border-t-vp-primary rounded-full animate-spin" />
          <p className="text-vp-text-muted text-sm">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center h-full text-vp-text-muted">
        <div className="text-center">
          <p className="text-lg">User not found</p>
          <p className="text-sm mt-1">This account may have been deleted</p>
        </div>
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
            <button className="text-center hover:opacity-80 transition-opacity">
              <p className="text-vp-text font-bold text-lg">{formatCount(user.followingCount)}</p>
              <p className="text-vp-text-muted text-xs">Following</p>
            </button>
            <button className="text-center hover:opacity-80 transition-opacity">
              <p className="text-vp-text font-bold text-lg">{formatCount(user.followerCount)}</p>
              <p className="text-vp-text-muted text-xs">Followers</p>
            </button>
            <button className="text-center hover:opacity-80 transition-opacity">
              <p className="text-vp-text font-bold text-lg">{formatCount(user.likeCount)}</p>
              <p className="text-vp-text-muted text-xs">Likes</p>
            </button>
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
                  onClick={() => setShowEditModal(true)}
                  variant="outline"
                  className="bg-transparent border-vp-border text-vp-text hover:bg-vp-surface"
                >
                  Edit profile
                </Button>
                <Button
                  onClick={() => setShowShareSheet(true)}
                  variant="outline"
                  size="icon"
                  className="bg-transparent border-vp-border text-vp-text hover:bg-vp-surface"
                >
                  <Share2 className="w-4 h-4" />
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
                  onClick={handleMessage}
                  variant="outline"
                  className="bg-transparent border-vp-border text-vp-text hover:bg-vp-surface"
                >
                  Message
                </Button>
                <Button
                  onClick={handleShare}
                  variant="outline"
                  size="icon"
                  className="bg-transparent border-vp-border text-vp-text hover:bg-vp-surface"
                >
                  <Share2 className="w-4 h-4" />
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
            {videos.length > 0 ? (
              <div className="grid grid-cols-3 gap-1">
                {videos.map(video => (
                  <VideoGridItem 
                    key={video.id} 
                    video={video} 
                    onClick={() => setSelectedVideo(video)}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-vp-text-muted">
                <Grid3X3 className="w-12 h-12 mb-2 opacity-50" />
                <p>No videos yet</p>
                {isOwnProfile && (
                  <Button
                    onClick={() => {
                      const { setCurrentTab } = useAppStore.getState();
                      setCurrentTab('create');
                    }}
                    className="mt-3 bg-vp-primary text-white"
                  >
                    Create your first video
                  </Button>
                )}
              </div>
            )}
          </TabsContent>

          <TabsContent value="liked" className="mt-4">
            {likedVideos.length > 0 ? (
              <div className="grid grid-cols-3 gap-1">
                {likedVideos.map(video => (
                  <VideoGridItem 
                    key={video.id} 
                    video={video} 
                    onClick={() => setSelectedVideo(video)}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-vp-text-muted">
                <Heart className="w-12 h-12 mb-2 opacity-50" />
                <p>Liked videos are private</p>
              </div>
            )}
          </TabsContent>

          {isOwnProfile && (
            <TabsContent value="saved" className="mt-4">
              {savedVideos.length > 0 ? (
                <div className="grid grid-cols-3 gap-1">
                  {savedVideos.map(video => (
                    <VideoGridItem 
                      key={video.id} 
                      video={video} 
                      onClick={() => setSelectedVideo(video)}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-vp-text-muted">
                  <Bookmark className="w-12 h-12 mb-2 opacity-50" />
                  <p>No saved videos yet</p>
                </div>
              )}
            </TabsContent>
          )}
        </Tabs>
      </div>

      {/* Video Preview Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-sm w-full aspect-[9/16]"
              onClick={e => e.stopPropagation()}
            >
              <video
                src={selectedVideo.videoUrl}
                className="w-full h-full object-cover rounded-lg"
                controls
                autoPlay
              />
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-2 right-2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="font-medium">{selectedVideo.caption}</p>
                <div className="flex items-center gap-4 mt-2 text-sm">
                  <span className="flex items-center gap-1">
                    <Heart className="w-4 h-4" /> {formatCount(selectedVideo.likeCount)}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" /> {formatCount(selectedVideo.commentCount)}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Profile Modal */}
      <AnimatePresence>
        {showEditModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setShowEditModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-vp-bg rounded-lg w-full max-w-md p-6"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-vp-text font-bold text-lg">Edit profile</h2>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="text-vp-text-muted hover:text-vp-text"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex justify-center mb-6">
                <div className="relative">
                  <Avatar className="w-20 h-20 border-2 border-vp-border">
                    <AvatarFallback className="vp-gradient text-white text-xl">
                      {editForm.displayName[0] || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <button className="absolute bottom-0 right-0 w-7 h-7 bg-vp-primary rounded-full flex items-center justify-center">
                    <Camera className="w-4 h-4 text-white" />
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-vp-text-muted text-sm mb-1 block">Name</label>
                  <input
                    type="text"
                    value={editForm.displayName}
                    onChange={e => setEditForm(prev => ({ ...prev, displayName: e.target.value }))}
                    className="w-full bg-vp-surface border border-vp-border rounded-lg px-3 py-2 text-vp-text focus:outline-none focus:ring-2 focus:ring-vp-primary"
                  />
                </div>
                <div>
                  <label className="text-vp-text-muted text-sm mb-1 block">Bio</label>
                  <textarea
                    value={editForm.bio}
                    onChange={e => setEditForm(prev => ({ ...prev, bio: e.target.value }))}
                    rows={3}
                    className="w-full bg-vp-surface border border-vp-border rounded-lg px-3 py-2 text-vp-text focus:outline-none focus:ring-2 focus:ring-vp-primary resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <Button
                  onClick={() => setShowEditModal(false)}
                  variant="outline"
                  className="flex-1 border-vp-border text-vp-text hover:bg-vp-surface"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleEditProfile}
                  className="flex-1 bg-vp-primary text-white hover:bg-vp-primary-hover"
                >
                  Save
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Share Sheet */}
      <AnimatePresence>
        {showShareSheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-end"
            onClick={() => setShowShareSheet(false)}
          >
            <motion.div
              initial={{ translateY: '100%' }}
              animate={{ translateY: 0 }}
              exit={{ translateY: '100%' }}
              className="bg-vp-bg rounded-t-2xl w-full p-6"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-12 h-1 bg-vp-border rounded-full mx-auto mb-6" />
              <h3 className="text-vp-text font-bold text-lg mb-4">Share profile</h3>
              <div className="grid grid-cols-4 gap-4 mb-6">
                {['Copy Link', 'Message', 'Email', 'More'].map((method, i) => (
                  <button
                    key={method}
                    className="flex flex-col items-center gap-2"
                    onClick={() => {
                      if (method === 'Copy Link') {
                        navigator.clipboard.writeText(window.location.href);
                      }
                      setShowShareSheet(false);
                    }}
                  >
                    <div className="w-14 h-14 bg-vp-surface rounded-full flex items-center justify-center">
                      {i === 0 && <Share2 className="w-6 h-6 text-vp-text" />}
                      {i === 1 && <MessageCircle className="w-6 h-6 text-vp-text" />}
                      {i === 2 && <Share2 className="w-6 h-6 text-vp-text" />}
                      {i === 3 && <Share2 className="w-6 h-6 text-vp-text" />}
                    </div>
                    <span className="text-vp-text text-xs">{method}</span>
                  </button>
                ))}
              </div>
              <Button
                onClick={() => setShowShareSheet(false)}
                className="w-full bg-vp-surface text-vp-text hover:bg-vp-surface/80"
              >
                Cancel
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function VideoGridItem({ video, onClick }: { video: Video; onClick: () => void }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="aspect-[9/12] bg-vp-surface rounded overflow-hidden relative cursor-pointer group"
    >
      {video.thumbnailUrl ? (
        <img src={video.thumbnailUrl} alt="" className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-vp-surface to-vp-bg flex items-center justify-center">
          <Play className="w-8 h-8 text-vp-text-muted" />
        </div>
      )}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
        <Play className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="absolute bottom-1 left-1 flex items-center gap-1 text-white text-xs">
        <Play className="w-3 h-3" />
        <span>{formatCount(video.likeCount)}</span>
      </div>
    </motion.div>
  );
}
