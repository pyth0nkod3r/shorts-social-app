# Short Video Platform Template - Setup Instructions

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ or Bun runtime
- npm, yarn, or bun package manager

### Setup Steps

```bash
# 1. Navigate to the project directory
cd your-project-folder

# 2. Install dependencies
bun install
# OR: npm install

# 3. Create the .env file (CRITICAL!)
# Create a file named `.env` in the project root with this content:
# DATABASE_URL="file:./db/custom.db"
echo 'DATABASE_URL="file:./db/custom.db"' > .env

# 4. Create the database directory
mkdir -p db

# 5. Push the database schema
bun run db:push
# OR: npx prisma db push

# 6. Seed the database with sample data
bunx tsx prisma/seed.ts
# OR: npx tsx prisma/seed.ts

# 7. Start the development server
bun run dev
# OR: npm run dev
```

### Troubleshooting

**"Environment variable not found: DATABASE_URL"**
- Make sure you created the `.env` file in the project root
- The file must be named exactly `.env` (not `.env.txt` or anything else)
- Content should be: `DATABASE_URL="file:./db/custom.db"`

**"Unable to open the database file"**
1. Create the db directory: `mkdir -p db`
2. Run: `bun run db:push`
3. Run: `bunx tsx prisma/seed.ts`
4. Clear Next.js cache and restart:
   ```bash
   rm -rf .next
   bun run dev
   ```

**Videos Not Playing**
- Sample videos use public URLs that may have CORS restrictions
- For reliable playback, add your own `.mp4` files to `public/videos/`
- Update video URLs in `prisma/seed.ts` to use local paths like `/videos/your-video.mp4`

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx              # Main app (tab-based navigation)
│   ├── api/                  # Backend API routes
│   └── globals.css           # Global styles + themes
├── components/
│   ├── shorts/               # Video platform components
│   └── ui/                   # shadcn/ui components
├── lib/
│   ├── db.ts                 # Prisma database client
│   └── store.ts              # Zustand state management
├── prisma/
│   ├── schema.prisma         # Database schema
│   └── seed.ts               # Sample data seeder
└── types/
    └── index.ts              # TypeScript types
```

## 🎨 Features

- ✅ Full-screen vertical video feed
- ✅ Like, comment, bookmark, share interactions
- ✅ User profiles with video grids
- ✅ Following/For You feed toggle
- ✅ Search and discovery
- ✅ Content creation interface
- ✅ Three themes: Dark, Light, Vibrant

## 🛠 Database Commands

```bash
# Push schema changes to database
bun run db:push

# Regenerate Prisma client
bunx prisma generate

# Reseed database with fresh data
bunx tsx prisma/seed.ts

# View database in Prisma Studio
bunx prisma studio
```

---

## 🔧 Environment Variables

Create `.env` file in project root:

```env
# SQLite database path (relative to project root)
DATABASE_URL="file:./db/custom.db"
```

---

## 📝 Note for Users Downloading This Project

When you download/export this project:

1. **The `.env` file might be missing** (hidden files often aren't included)
   - Create it manually: `echo 'DATABASE_URL="file:./db/custom.db"' > .env`

2. **The `db/` directory might be empty**
   - Run `bun run db:push` to create the database

3. **Clear the `.next` cache before starting**
   - Run `rm -rf .next` to clear cached builds

---

## Need Help?

1. Clear all caches: `rm -rf .next node_modules/.cache`
2. Reinstall: `bun install`
3. Recreate database: `bun run db:push && bunx tsx prisma/seed.ts`
4. Restart: `bun run dev`
