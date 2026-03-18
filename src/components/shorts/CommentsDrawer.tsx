'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Heart, Send } from 'lucide-react';
import { Drawer, DrawerContent } from '@/components/ui/drawer';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import type { Comment } from '@/types';

interface CommentsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  videoId: string | null;
  userId: string | null;
}

function formatTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - new Date(date).getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}d`;
  if (hours > 0) return `${hours}h`;
  if (minutes > 0) return `${minutes}m`;
  return 'now';
}

export function CommentsDrawer({ isOpen, onClose, videoId, userId }: CommentsDrawerProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen && videoId) {
      fetchComments();
    }
  }, [isOpen, videoId]);

  const fetchComments = async () => {
    if (!videoId) return;
    setIsLoading(true);
    try {
      const response = await fetch(`/api/comments?videoId=${videoId}&userId=${userId}`);
      const data = await response.json();
      setComments(data.comments || []);
    } catch (error) {
      console.error('Failed to fetch comments:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitComment = async () => {
    if (!newComment.trim() || !videoId || !userId) return;

    try {
      const response = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoId,
          userId,
          content: newComment.trim(),
        }),
      });
      const data = await response.json();
      
      if (data.comment) {
        setComments(prev => [data.comment, ...prev]);
        setNewComment('');
      }
    } catch (error) {
      console.error('Failed to post comment:', error);
    }
  };

  const renderComment = (comment: Comment, isReply = false) => (
    <div key={comment.id} className={cn('flex gap-3', isReply && 'ml-10 mt-3')}>
      <Avatar className="w-8 h-8 flex-shrink-0">
        <AvatarImage src={comment.user.avatar || undefined} />
        <AvatarFallback className="vp-gradient text-white text-xs">
          {comment.user.displayName[0]}
        </AvatarFallback>
      </Avatar>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-vp-text text-sm font-medium">
            {comment.user.username}
          </span>
          <span className="text-vp-text-muted text-xs">
            {formatTime(comment.createdAt)}
          </span>
        </div>
        
        <p className="text-vp-text-muted text-sm mt-0.5">{comment.content}</p>
        
        <div className="flex items-center gap-4 mt-2">
          <button className="flex items-center gap-1 text-vp-text-muted text-xs hover:text-vp-text transition-colors">
            <Heart className="w-3 h-3" />
            {comment.likeCount > 0 && <span>{comment.likeCount}</span>}
          </button>
          <button className="text-vp-text-muted text-xs hover:text-vp-text transition-colors">
            Reply
          </button>
        </div>

        {/* Replies */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-2">
            {comment.replies.map(reply => renderComment(reply, true))}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <Drawer open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DrawerContent className="bg-vp-surface border-t border-vp-border h-[70vh] max-h-[70vh]">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-vp-border">
            <span className="text-vp-text font-medium">
              {comments.length} comments
            </span>
            <button onClick={onClose} className="text-vp-text-muted hover:text-vp-text">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Comments List */}
          <ScrollArea className="flex-1 px-4 py-3">
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="w-6 h-6 border-2 border-vp-border border-t-vp-primary rounded-full animate-spin" />
              </div>
            ) : comments.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-vp-text-muted">
                <p>No comments yet</p>
                <p className="text-sm">Be the first to comment!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {comments.map(comment => renderComment(comment))}
              </div>
            )}
          </ScrollArea>

          {/* Input */}
          <div className="flex items-center gap-3 px-4 py-3 border-t border-vp-border">
            <Avatar className="w-8 h-8">
              <AvatarFallback className="vp-gradient text-white text-xs">
                U
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 flex items-center gap-2 bg-vp-surface/50 rounded-full px-4 py-2 border border-vp-border">
              <input
                type="text"
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmitComment()}
                className="flex-1 bg-transparent text-vp-text text-sm outline-none placeholder:text-vp-text-muted"
              />
              <button
                onClick={handleSubmitComment}
                disabled={!newComment.trim()}
                className="text-vp-primary disabled:text-vp-text-muted"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
