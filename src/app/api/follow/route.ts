import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { followerId, followingId } = body;

    // Check if already following
    const existingFollow = await db.follow.findUnique({
      where: {
        followerId_followingId: {
          followerId,
          followingId,
        },
      },
    });

    if (existingFollow) {
      // Unfollow
      await db.follow.delete({
        where: {
          id: existingFollow.id,
        },
      });

      await db.user.update({
        where: { id: followerId },
        data: { followingCount: { decrement: 1 } },
      });

      await db.user.update({
        where: { id: followingId },
        data: { followerCount: { decrement: 1 } },
      });

      return NextResponse.json({ following: false });
    }

    // Follow
    await db.follow.create({
      data: {
        followerId,
        followingId,
      },
    });

    await db.user.update({
      where: { id: followerId },
      data: { followingCount: { increment: 1 } },
    });

    await db.user.update({
      where: { id: followingId },
      data: { followerCount: { increment: 1 } },
    });

    return NextResponse.json({ following: true });
  } catch (error) {
    console.error('Error toggling follow:', error);
    return NextResponse.json({ error: 'Failed to toggle follow' }, { status: 500 });
  }
}
