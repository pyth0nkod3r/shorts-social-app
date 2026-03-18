import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId') || 'user_1';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    const videos = await db.video.findMany({
      include: {
        user: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
      skip: (page - 1) * limit,
      take: limit,
    });

    // Check if user has liked/bookmarked each video
    const videosWithStatus = await Promise.all(
      videos.map(async (video) => {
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

        return {
          ...video,
          isLiked: !!isLiked,
          isBookmarked: !!isBookmarked,
          isFollowing: !!isFollowing,
        };
      })
    );

    return NextResponse.json({ videos: videosWithStatus });
  } catch (error) {
    console.error('Error fetching videos:', error);
    return NextResponse.json({ error: 'Failed to fetch videos' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, videoUrl, caption, soundName, thumbnailUrl } = body;

    const video = await db.video.create({
      data: {
        userId,
        videoUrl,
        caption,
        soundName,
        thumbnailUrl,
      },
      include: {
        user: true,
      },
    });

    return NextResponse.json({ video });
  } catch (error) {
    console.error('Error creating video:', error);
    return NextResponse.json({ error: 'Failed to create video' }, { status: 500 });
  }
}
