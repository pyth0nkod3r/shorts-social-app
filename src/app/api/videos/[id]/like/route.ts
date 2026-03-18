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

    // Check if already liked
    const existingLike = await db.like.findUnique({
      where: {
        userId_videoId: {
          userId,
          videoId,
        },
      },
    });

    if (existingLike) {
      // Unlike
      await db.like.delete({
        where: {
          id: existingLike.id,
        },
      });

      await db.video.update({
        where: { id: videoId },
        data: {
          likeCount: { decrement: 1 },
        },
      });

      return NextResponse.json({ liked: false });
    }

    // Like
    await db.like.create({
      data: {
        userId,
        videoId,
      },
    });

    await db.video.update({
      where: { id: videoId },
      data: {
        likeCount: { increment: 1 },
      },
    });

    return NextResponse.json({ liked: true });
  } catch (error) {
    console.error('Error toggling like:', error);
    return NextResponse.json({ error: 'Failed to toggle like' }, { status: 500 });
  }
}
