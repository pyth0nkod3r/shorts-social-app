import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: videoId } = await params;
    const body = await request.json();
    const { userId } = body;

    // Check if already bookmarked
    const existingBookmark = await db.bookmark.findUnique({
      where: {
        userId_videoId: {
          userId,
          videoId,
        },
      },
    });

    if (existingBookmark) {
      // Remove bookmark
      await db.bookmark.delete({
        where: {
          id: existingBookmark.id,
        },
      });

      await db.video.update({
        where: { id: videoId },
        data: {
          bookmarkCount: { decrement: 1 },
        },
      });

      return NextResponse.json({ bookmarked: false });
    }

    // Bookmark
    await db.bookmark.create({
      data: {
        userId,
        videoId,
      },
    });

    await db.video.update({
      where: { id: videoId },
      data: {
        bookmarkCount: { increment: 1 },
      },
    });

    return NextResponse.json({ bookmarked: true });
  } catch (error) {
    console.error('Error toggling bookmark:', error);
    return NextResponse.json({ error: 'Failed to toggle bookmark' }, { status: 500 });
  }
}
