export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string | null;
  bio: string | null;
  verified: boolean;
  followerCount: number;
  followingCount: number;
  likeCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Video {
  id: string;
  userId: string;
  user: User;
  videoUrl: string;
  thumbnailUrl: string | null;
  caption: string | null;
  soundName: string | null;
  soundId: string | null;
  likeCount: number;
  commentCount: number;
  shareCount: number;
  bookmarkCount: number;
  createdAt: Date;
  updatedAt: Date;
  isLiked?: boolean;
  isBookmarked?: boolean;
  isFollowing?: boolean;
}

export interface Comment {
  id: string;
  videoId: string;
  userId: string;
  user: User;
  content: string;
  likeCount: number;
  parentCommentId: string | null;
  replies?: Comment[];
  createdAt: Date;
  updatedAt: Date;
  isLiked?: boolean;
}

export interface Sound {
  id: string;
  name: string;
  artist: string | null;
  audioUrl: string | null;
  videoCount: number;
  coverUrl: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'like' | 'comment' | 'follow' | 'mention';
  fromUserId: string | null;
  videoId: string | null;
  commentId: string | null;
  isRead: boolean;
  createdAt: Date;
}

export type PageTab = 'home' | 'discover' | 'create' | 'inbox' | 'profile';

export type ThemeName = 'dark' | 'light' | 'vibrant';

export type FeedType = 'foryou' | 'following';

export interface AppState {
  currentTab: PageTab;
  setCurrentTab: (tab: PageTab) => void;
  currentUserId: string | null;
  setCurrentUserId: (id: string | null) => void;
  isCommentsOpen: boolean;
  setIsCommentsOpen: (open: boolean) => void;
  currentVideoId: string | null;
  setCurrentVideoId: (id: string | null) => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  feedType: FeedType;
  setFeedType: (type: FeedType) => void;
}
