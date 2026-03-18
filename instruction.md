# Short Video Platform Template - Agent Instructions

## Overview

This is a production-ready **Short Video Platform Template** that can be used to scaffold video-based social media applications. The template provides a complete foundation including:

- Full-screen vertical video feed with snap scrolling
- Video player with interactions (like, comment, bookmark, share)
- User profiles with video grids
- Discovery/search functionality
- Content creation interface
- Notification/inbox system
- **Multi-theme support** (Dark, Light, Vibrant)

---

## 🚀 Quick Start (Local Development)

### Prerequisites

- Node.js 18+ or Bun runtime
- SQLite (built-in with Prisma)

### Setup Steps

```bash
# 1. Install dependencies
bun install
# or
npm install

# 2. Create the database directory (if it doesn't exist)
mkdir -p db

# 3. Push the database schema
bun run db:push
# or
npx prisma db push

# 4. Seed the database with sample data
bunx tsx prisma/seed.ts
# or
npx tsx prisma/seed.ts

# 5. Start the development server
bun run dev
# or
npm run dev
```

### Troubleshooting

**Database Errors ("Unable to open database file"):**
1. Make sure the `db/` directory exists in the project root
2. Verify `.env` contains: `DATABASE_URL="file:./db/custom.db"`
3. Run `bun run db:push` to create the database schema
4. Run `bunx tsx prisma/seed.ts` to populate sample data

**Videos Not Playing:**
- The sample videos use external URLs that may have CORS restrictions
- Replace with local videos in `public/videos/` folder for reliable playback
- Update seed data video URLs if needed

---

## How to Use This Template

When a user requests to build a video-based social application, use this template as the foundation. Follow these steps:

### 1. Understand User Requirements

Identify what the user wants to build:
- Short video platform (like the template)
- Live streaming application
- Video sharing community
- Educational video platform
- Any vertical video-based app

### 2. Customize the Template

Based on user requirements, modify:

| Component | Customization Options |
|-----------|----------------------|
| **Theme** | Choose from `dark`, `light`, or `vibrant` themes |
| **Branding** | Update colors, logos, app name |
| **Features** | Enable/disable specific features |
| **Data Models** | Extend Prisma schema for custom needs |
| **API Routes** | Add custom endpoints |

### 3. Apply Theme

The template supports three built-in themes. To apply a theme:

```typescript
// In the root layout or page component
import { applyTheme } from '@/lib/theme';

// Apply theme on mount
useEffect(() => {
  applyTheme('dark'); // 'dark' | 'light' | 'vibrant'
}, []);
```

Or use the Zustand store:

```typescript
import { useAppStore } from '@/lib/store';

const { setTheme } = useAppStore();
setTheme('vibrant');
```

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main app entry (tab-based navigation)
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles + theme variables
│   └── api/
│       ├── videos/           # Video CRUD + interactions
│       ├── comments/         # Comments API
│       ├── users/            # User profile API
│       ├── follow/           # Follow/unfollow API
│       └── search/           # Search API
│
├── components/
│   ├── ui/                   # shadcn/ui components (pre-installed)
│   └── shorts/               # Video platform components
│       ├── BottomNav.tsx     # Bottom navigation bar
│       ├── Header.tsx        # Top header with search
│       ├── VideoFeed.tsx     # Main video feed container
│       ├── VideoCard.tsx     # Individual video card
│       ├── VideoPlayer.tsx   # Video player with controls
│       ├── InteractionSidebar.tsx  # Like/comment/share buttons
│       ├── VideoInfo.tsx     # Video metadata overlay
│       ├── CommentsDrawer.tsx # Comments slide-up drawer
│       ├── ProfilePage.tsx   # User profile page
│       ├── DiscoverPage.tsx  # Search/discover page
│       ├── CreatePage.tsx    # Content creation page
│       ├── InboxPage.tsx     # Notifications/messages
│       └── ThemeSwitcher.tsx # Theme toggle component
│
├── lib/
│   ├── db.ts                 # Prisma client
│   ├── utils.ts              # Utility functions
│   ├── store.ts              # Zustand global state
│   └── theme.ts              # Theme configuration
│
├── types/
│   └── index.ts              # TypeScript interfaces
│
└── hooks/
    └── use-*.ts              # Custom React hooks
```

---

## Theme System

### Available Themes

| Theme | CSS Class | Description |
|-------|-----------|-------------|
| Dark | `theme-dark` | Sleek dark theme (default) |
| Light | `theme-light` | Clean, bright theme |
| Vibrant | `theme-vibrant` | Colorful, energetic theme |

### CSS Variables

Each theme defines these variables:

```css
--vp-bg           /* Background color */
--vp-surface      /* Card/surface color */
--vp-text         /* Primary text color */
--vp-text-muted   /* Secondary text color */
--vp-primary      /* Primary accent color */
--vp-primary-hover /* Primary hover state */
--vp-secondary    /* Secondary accent color */
--vp-accent       /* Additional accent */
--vp-like         /* Like button color */
--vp-bookmark     /* Bookmark color */
--vp-border       /* Border color */
--vp-gradient-start /* Gradient start */
--vp-gradient-end /* Gradient end */
```

### Using Theme Variables

```tsx
// In any component
<div className="bg-vp-bg text-vp-text">
  <button className="bg-vp-primary hover:bg-vp-primary-hover">
    Action
  </button>
</div>
```

### Creating Custom Themes

Add a new theme to `globals.css`:

```css
.theme-custom {
  --vp-bg: oklch(0.1 0 0);
  --vp-surface: oklch(0.15 0 0);
  --vp-text: oklch(1 0 0);
  --vp-text-muted: oklch(0.7 0 0);
  --vp-primary: oklch(0.6 0.2 180);
  --vp-primary-hover: oklch(0.65 0.22 180);
  /* ... other variables */
}
```

---

## Database Models

### Core Models (Prisma)

```prisma
model User {
  id            String     @id @default(cuid())
  username      String     @unique
  displayName   String
  avatar        String?
  bio           String?
  verified      Boolean    @default(false)
  followerCount Int        @default(0)
  followingCount Int       @default(0)
  likeCount     Int        @default(0)
  videos        Video[]
  comments      Comment[]
  likes         Like[]
  followers     Follow[]   @relation("UserFollowers")
  following     Follow[]   @relation("UserFollowing")
  bookmarks     Bookmark[]
}

model Video {
  id             String     @id @default(cuid())
  userId         String
  user           User       @relation(fields: [userId], references: [id])
  videoUrl       String
  thumbnailUrl   String?
  caption        String?
  soundName      String?
  likeCount      Int        @default(0)
  commentCount   Int        @default(0)
  shareCount     Int        @default(0)
  bookmarkCount  Int        @default(0)
  comments       Comment[]
  likes          Like[]
  bookmarks      Bookmark[]
}

model Comment {
  id              String     @id @default(cuid())
  videoId         String
  userId          String
  content         String
  likeCount       Int        @default(0)
  parentCommentId String?
  replies         Comment[]  @relation("CommentReplies")
}

model Like {
  id        String   @id @default(cuid())
  userId    String
  videoId   String
  @@unique([userId, videoId])
}

model Follow {
  id          String   @id @default(cuid())
  followerId  String
  followingId String
  @@unique([followerId, followingId])
}

model Bookmark {
  id        String   @id @default(cuid())
  userId    String
  videoId   String
  @@unique([userId, videoId])
}
```

### Extending the Schema

To add custom fields:

```prisma
model Video {
  // ... existing fields
  category      String?    // Add category
  tags          String?    // Add tags
  isPublic      Boolean    @default(true)
  viewCount     Int        @default(0)
}
```

Run after schema changes:
```bash
bun run db:push
```

---

## API Endpoints

### Videos

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/videos` | Get video feed (paginated) |
| POST | `/api/videos` | Create new video |
| GET | `/api/videos/[id]` | Get single video |
| POST | `/api/videos/[id]/like` | Toggle like |
| POST | `/api/videos/[id]/bookmark` | Toggle bookmark |

### Comments

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/comments?videoId=xxx` | Get video comments |
| POST | `/api/comments` | Create comment |

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/[id]` | Get user profile |
| GET | `/api/users/[id]/videos` | Get user's videos |

### Social

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/follow` | Follow/unfollow user |
| GET | `/api/search?q=xxx` | Search users, videos, sounds |

---

## Component Customization

### Video Player

Customize in `VideoPlayer.tsx`:

```tsx
// Change double-tap behavior
const handleDoubleTap = () => {
  // Custom action
};

// Add custom controls
<button onClick={handleCustomAction}>
  <CustomIcon />
</button>
```

### Interaction Buttons

Modify in `InteractionSidebar.tsx`:

```tsx
// Add new interaction button
<button onClick={onCustomAction}>
  <CustomIcon className="w-6 h-6 text-vp-text" />
  <span>{formatCount(customCount)}</span>
</button>
```

### Navigation

Update tabs in `BottomNav.tsx`:

```tsx
const tabs = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'discover', icon: Search, label: 'Discover' },
  { id: 'create', icon: Plus, label: 'Create', special: true },
  { id: 'inbox', icon: MessageCircle, label: 'Inbox' },
  { id: 'profile', icon: User, label: 'Profile' },
  // Add custom tab
  { id: 'custom', icon: CustomIcon, label: 'Custom' },
];
```

---

## State Management

The app uses Zustand for global state. Access state in any component:

```tsx
import { useAppStore } from '@/lib/store';

function MyComponent() {
  const { 
    currentTab,      // Current active tab
    setCurrentTab,   // Change tab
    theme,           // Current theme
    setTheme,        // Change theme
    isMuted,         // Video mute state
    setIsMuted,      // Toggle mute
    currentUserId,   // Logged-in user ID
  } = useAppStore();

  return (
    <button onClick={() => setTheme('vibrant')}>
      Switch to Vibrant
    </button>
  );
}
```

---

## Styling Guidelines

### Using Tailwind with Theme Variables

```tsx
// Background
<div className="bg-vp-bg" />

// Text
<p className="text-vp-text" />
<p className="text-vp-text-muted" />

// Primary button
<button className="bg-vp-primary hover:bg-vp-primary-hover text-white" />

// Card surface
<div className="bg-vp-surface border border-vp-border rounded-lg" />

// Gradient
<div className="vp-gradient" />
```

### Custom Animations

Use Framer Motion for animations:

```tsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  exit={{ opacity: 0 }}
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Content
</motion.div>
```

---

## Common Customization Tasks

### 1. Change App Name

Update in `Header.tsx` and `page.tsx`:

```tsx
// Header.tsx
<h1 className="text-vp-text font-bold">YourAppName</h1>
```

### 2. Change Primary Colors

Edit theme variables in `globals.css`:

```css
.theme-dark {
  --vp-primary: oklch(0.6 0.2 280); /* Purple instead of pink */
  --vp-primary-hover: oklch(0.65 0.22 280);
}
```

### 3. Add New Page/Tab

1. Create component in `src/components/shorts/NewPage.tsx`
2. Add to `BottomNav.tsx` tabs array
3. Add route in `page.tsx`:

```tsx
{currentTab === 'newpage' && (
  <motion.div key="newpage" /* ... */>
    <NewPage />
  </motion.div>
)}
```

### 4. Add New API Endpoint

1. Create `src/app/api/newroute/route.ts`
2. Implement GET/POST handlers:

```tsx
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  const data = await db.model.findMany();
  return NextResponse.json({ data });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const item = await db.model.create({ data: body });
  return NextResponse.json({ item });
}
```

---

## Performance Considerations

1. **Video Loading**: Videos are lazy-loaded as user scrolls
2. **Infinite Scroll**: Automatically loads more videos near end of feed
3. **Optimistic Updates**: Like/bookmark counts update immediately
4. **Theme Caching**: Selected theme persists in localStorage

---

## Testing Checklist

Before deploying, verify:

- [ ] Video feed scrolls smoothly
- [ ] Videos auto-play when active
- [ ] Like button toggles correctly
- [ ] Comments drawer opens/closes
- [ ] Profile page shows user videos
- [ ] Search returns results
- [ ] Theme switcher works
- [ ] All theme colors display correctly
- [ ] Responsive on mobile/tablet/desktop

---

## Deployment Notes

1. Set `DATABASE_URL` environment variable
2. Run `bun run db:push` to create tables
3. Run seed script: `bunx tsx prisma/seed.ts`
4. Build: `bun run build`
5. Start: `bun run start`

---

## Support

For issues or questions:
1. Check `dev.log` for errors
2. Run `bun run lint` for code issues
3. Review Prisma schema for database errors
4. Check browser console for runtime errors

---

## Summary

This template provides a complete foundation for building video-based social applications. Key features:

✅ Full-screen vertical video feed
✅ Working interactions (like, comment, share, bookmark)
✅ User profiles with video grids
✅ Discovery/search functionality
✅ Content creation interface
✅ Notification system
✅ **Three built-in themes** (Dark, Light, Vibrant)
✅ Responsive design
✅ Type-safe with TypeScript
✅ Production-ready API routes

Use this as a starting point and customize based on user requirements.
