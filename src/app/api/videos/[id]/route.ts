import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || 'user_1';

    const video = await db.video.findUnique({
      where: { id },
      include: {
        user: true,
      },
    });

    if (!video) {
      return NextResponse.json({ error: 'Video not found' }, { status: 404 });
    }

    const [isLiked, isBookmarked, isFollowing] = await Promise.all([
      db.like.findUnique({
        where: {
          userId_videoId: {
            userId,
            videoId: video.id,
          },
        },
      }),
      db.bookmark.findUnique({
        where: {
          userId_videoId: {
            userId,
            videoId: video.id,
          },
        },
      }),
      db.follow.findUnique({
        where: {
          followerId_followingId: {
            followerId: userId,
            followingId: video.userId,
          },
        },
      }),
    ]);

    return NextResponse.json({
      video: {
        ...video,
        isLiked: !!isLiked,
        isBookmarked: !!isBookmarked,
        isFollowing: !!isFollowing,
      },
    });
  } catch (error) {
    console.error('Error fetching video:', error);
    return NextResponse.json({ error: 'Failed to fetch video' }, { status: 500 });
  }
}
