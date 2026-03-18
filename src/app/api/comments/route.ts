import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const videoId = searchParams.get('videoId');
    const userId = searchParams.get('userId') || 'user_1';

    if (!videoId) {
      return NextResponse.json({ error: 'Video ID is required' }, { status: 400 });
    }

    const comments = await db.comment.findMany({
      where: {
        videoId,
        parentCommentId: null,
      },
      include: {
        user: true,
        replies: {
          include: {
            user: true,
          },
          orderBy: {
            createdAt: 'asc',
          },
          take: 3,
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: 50,
    });

    // Get like status for each comment
    const commentsWithStatus = await Promise.all(
      comments.map(async (comment) => {
        const repliesWithStatus = await Promise.all(
          (comment.replies || []).map(async (reply) => ({
            ...reply,
            isLiked: false, // Simplified for demo
          }))
        );

        return {
          ...comment,
          replies: repliesWithStatus,
          isLiked: false, // Simplified for demo
        };
      })
    );

    return NextResponse.json({ comments: commentsWithStatus });
  } catch (error) {
    console.error('Error fetching comments:', error);
    return NextResponse.json({ error: 'Failed to fetch comments' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { videoId, userId, content, parentCommentId } = body;

    const comment = await db.comment.create({
      data: {
        videoId,
        userId,
        content,
        parentCommentId,
      },
      include: {
        user: true,
      },
    });

    await db.video.update({
      where: { id: videoId },
      data: {
        commentCount: { increment: 1 },
      },
    });

    return NextResponse.json({ comment });
  } catch (error) {
    console.error('Error creating comment:', error);
    return NextResponse.json({ error: 'Failed to create comment' }, { status: 500 });
  }
}
