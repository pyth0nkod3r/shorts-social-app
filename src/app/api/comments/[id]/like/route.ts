import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { isLiked } = body;

    // Update like count
    const comment = await db.comment.update({
      where: { id },
      data: {
        likeCount: isLiked ? { increment: 1 } : { decrement: 1 },
      },
    });

    return NextResponse.json({ success: true, likeCount: comment.likeCount });
  } catch (error) {
    console.error('Error toggling comment like:', error);
    return NextResponse.json(
      { error: 'Failed to toggle comment like' },
      { status: 500 }
    );
  }
}
