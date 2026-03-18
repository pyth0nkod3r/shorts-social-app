import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const currentUserId = searchParams.get('currentUserId') || 'user_1';
    const type = searchParams.get('type') || 'videos';

    if (type === 'videos') {
      const videos = await db.video.findMany({
        where: { userId: id },
        include: { user: true },
        orderBy: { createdAt: 'desc' },
      });

      const videosWithStatus = await Promise.all(
        videos.map(async (video) => {
          const [isLiked, isBookmarked] = await Promise.all([
            db.like.findUnique({
              where: {
                userId_videoId: { userId: currentUserId, videoId: video.id },
              },
            }),
            db.bookmark.findUnique({
              where: {
                userId_videoId: { userId: currentUserId, videoId: video.id },
              },
            }),
          ]);

          return {
            ...video,
            isLiked: !!isLiked,
            isBookmarked: !!isBookmarked,
            isFollowing: true,
          };
        })
      );

      return NextResponse.json({ videos: videosWithStatus });
    }

    if (type === 'liked') {
      const likes = await db.like.findMany({
        where: { userId: id },
        include: {
          video: {
            include: { user: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      });

      const videos = likes.map((like) => ({
        ...like.video,
        isLiked: true,
        isBookmarked: false,
        isFollowing: false,
      }));

      return NextResponse.json({ videos });
    }

    return NextResponse.json({ videos: [] });
  } catch (error) {
    console.error('Error fetching user videos:', error);
    return NextResponse.json({ error: 'Failed to fetch user videos' }, { status: 500 });
  }
}
