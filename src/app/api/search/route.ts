import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q') || '';
    const type = searchParams.get('type') || 'all';

    if (type === 'users' || type === 'all') {
      const users = await db.user.findMany({
        where: {
          OR: [
            { username: { contains: query } },
            { displayName: { contains: query } },
          ],
        },
        take: 10,
      });

      if (type === 'users') {
        return NextResponse.json({ users });
      }
    }

    if (type === 'videos' || type === 'all') {
      const videos = await db.video.findMany({
        where: {
          OR: [
            { caption: { contains: query } },
            { soundName: { contains: query } },
          ],
        },
        include: { user: true },
        take: 10,
      });

      if (type === 'videos') {
        return NextResponse.json({ videos });
      }
    }

    if (type === 'sounds' || type === 'all') {
      const sounds = await db.sound.findMany({
        where: {
          OR: [
            { name: { contains: query } },
            { artist: { contains: query } },
          ],
        },
        take: 10,
      });

      if (type === 'sounds') {
        return NextResponse.json({ sounds });
      }
    }

    // Return all results
    const [users, videos, sounds] = await Promise.all([
      db.user.findMany({
        where: {
          OR: [
            { username: { contains: query } },
            { displayName: { contains: query } },
          ],
        },
        take: 10,
      }),
      db.video.findMany({
        where: {
          OR: [
            { caption: { contains: query } },
            { soundName: { contains: query } },
          ],
        },
        include: { user: true },
        take: 10,
      }),
      db.sound.findMany({
        where: {
          OR: [
            { name: { contains: query } },
            { artist: { contains: query } },
          ],
        },
        take: 10,
      }),
    ]);

    return NextResponse.json({ users, videos, sounds });
  } catch (error) {
    console.error('Error searching:', error);
    return NextResponse.json({ error: 'Failed to search' }, { status: 500 });
  }
}
