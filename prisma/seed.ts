import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const sampleVideos = [
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
  'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4',
];

const sounds = [
  { name: 'Original Sound', artist: 'Various Artists' },
  { name: 'Summer Vibes 2024', artist: 'DJ Tropical' },
  { name: 'Dance Challenge Beat', artist: 'BeatMaker Pro' },
  { name: 'Chill Lofi Beats', artist: 'Lofi Girl' },
  { name: 'Trending Sound #1', artist: 'Viral Sounds' },
  { name: 'Workout Motivation', artist: 'Fitness Beats' },
  { name: 'Emotional Piano', artist: 'Piano Masters' },
  { name: 'Hip Hop Beat', artist: 'Urban Producer' },
];

const captions = [
  'This is insane! 🤯 #viral #fyp #trending',
  'Wait for it... 😱 #funny #comedy #relatable',
  'POV: When you finally get it right 💪 #motivation #success',
  'Life update! What do you think? 🤔 #life #update',
  'Who else relates to this? 😂 #relatable #comedy',
  'Tutorial coming in hot! 🔥 #tutorial #howto #tips',
  'This took me 5 hours to make 📱 #creative #art',
  'Rate this 1-10! ⭐ #rating #viral #fyp',
  'Tag someone who needs to see this 👀 #tag #share',
  'Day 47 of doing this every day 💪 #challenge #consistency',
  'Can we hit 1M likes? 🙏 #viral #goals #dreams',
  'The ending will shock you! 😲 #plotwist #unexpected',
  'Reply to @user this is my response! 📲 #reply #qna',
];

async function main() {
  console.log('Seeding database...');

  // Clear existing data first (including users)
  console.log('Clearing existing data...');
  await prisma.comment.deleteMany({});
  await prisma.like.deleteMany({});
  await prisma.bookmark.deleteMany({});
  await prisma.follow.deleteMany({});
  await prisma.video.deleteMany({});
  await prisma.notification.deleteMany({});
  await prisma.sound.deleteMany({});
  await prisma.user.deleteMany({});

  // Create sounds
  const createdSounds = await Promise.all(
    sounds.map((sound, index) =>
      prisma.sound.create({
        data: {
          id: `sound_${index + 1}`,
          name: sound.name,
          artist: sound.artist,
          videoCount: Math.floor(Math.random() * 10000) + 100,
        },
      })
    )
  );

  // Create users
  const users = [
    {
      id: 'user_1',
      username: 'dancequeen',
      displayName: 'Sarah Dance 💃',
      bio: 'Professional dancer | 1M+ followers | Living my dream ✨',
      verified: true,
      followerCount: 1250000,
      followingCount: 234,
      likeCount: 45000000,
    },
    {
      id: 'user_2',
      username: 'comedyking',
      displayName: 'Mike Laughs 😂',
      bio: 'Making you laugh one video at a time 🎭 Comedy shows every Friday!',
      verified: true,
      followerCount: 3400000,
      followingCount: 89,
      likeCount: 120000000,
    },
    {
      id: 'user_3',
      username: 'foodie_adventures',
      displayName: 'Chef Alex 🍳',
      bio: 'Professional chef | Recipe creator | Food is love ❤️',
      verified: false,
      followerCount: 890000,
      followingCount: 456,
      likeCount: 23000000,
    },
    {
      id: 'user_4',
      username: 'fitness_journey',
      displayName: 'Jake Strong 💪',
      bio: 'Personal trainer | Transform your body, transform your life 🔥',
      verified: true,
      followerCount: 2100000,
      followingCount: 123,
      likeCount: 78000000,
    },
    {
      id: 'user_5',
      username: 'tech_guru',
      displayName: 'Tech Expert 📱',
      bio: 'Latest tech reviews | Tips & tricks | Gadget lover 🖥️',
      verified: false,
      followerCount: 567000,
      followingCount: 78,
      likeCount: 12000000,
    },
    {
      id: 'user_6',
      username: 'travel_with_me',
      displayName: 'Wanderlust Emma 🌍',
      bio: 'Exploring the world one country at a time ✈️ 45 countries visited!',
      verified: true,
      followerCount: 4500000,
      followingCount: 234,
      likeCount: 156000000,
    },
    {
      id: 'user_7',
      username: 'music_producer',
      displayName: 'Beat Master 🎵',
      bio: 'Producing beats since 2015 | DM for collabs 🎹',
      verified: false,
      followerCount: 234000,
      followingCount: 567,
      likeCount: 5600000,
    },
    {
      id: 'user_8',
      username: 'diy_queen',
      displayName: 'Crafty Kelly ✂️',
      bio: 'DIY tutorials | Home decor | Upcycling ♻️ Turn trash to treasure!',
      verified: false,
      followerCount: 780000,
      followingCount: 234,
      likeCount: 18000000,
    },
  ];

  const createdUsers = await Promise.all(
    users.map((user) =>
      prisma.user.create({
        data: user,
      })
    )
  );

  // Create videos
  const videoPromises = [];
  for (let i = 0; i < 15; i++) {
    const user = createdUsers[i % createdUsers.length];
    const sound = createdSounds[i % createdSounds.length];
    const videoUrl = sampleVideos[i % sampleVideos.length];
    const caption = captions[i % captions.length];

    videoPromises.push(
      prisma.video.create({
        data: {
          userId: user.id,
          videoUrl,
          thumbnailUrl: null,
          caption,
          soundName: `${sound.name} - ${sound.artist}`,
          soundId: sound.id,
          likeCount: Math.floor(Math.random() * 500000) + 1000,
          commentCount: Math.floor(Math.random() * 5000) + 100,
          shareCount: Math.floor(Math.random() * 10000) + 500,
          bookmarkCount: Math.floor(Math.random() * 20000) + 100,
        },
      })
    );
  }

  const createdVideos = await Promise.all(videoPromises);

  // Create some likes
  for (let i = 0; i < 20; i++) {
    const user = createdUsers[Math.floor(Math.random() * createdUsers.length)];
    const video = createdVideos[Math.floor(Math.random() * createdVideos.length)];

    try {
      await prisma.like.create({
        data: {
          userId: user.id,
          videoId: video.id,
        },
      });
    } catch {
      // Skip duplicates
    }
  }

  // Create some follows - ensure user_1 follows specific users
  // user_1 follows user_2, user_3, user_4, user_5
  const usersToFollow = ['user_2', 'user_3', 'user_4', 'user_5'];
  for (const followingId of usersToFollow) {
    try {
      await prisma.follow.create({
        data: {
          followerId: 'user_1',
          followingId: followingId,
        },
      });
    } catch {
      // Skip duplicates
    }
  }

  // Create some random follows between other users
  for (let i = 0; i < 10; i++) {
    const follower = createdUsers[Math.floor(Math.random() * createdUsers.length)];
    const following = createdUsers[Math.floor(Math.random() * createdUsers.length)];

    if (follower.id !== following.id && follower.id !== 'user_1') {
      try {
        await prisma.follow.create({
          data: {
            followerId: follower.id,
            followingId: following.id,
          },
        });
      } catch {
        // Skip duplicates
      }
    }
  }

  // Create some comments
  const commentTexts = [
    'This is amazing! 🔥',
    'How do you do that?! 🤔',
    'Best video I\'ve seen today!',
    'Can you make a tutorial? 😊',
    'OMG so good! 👏',
    'This deserves more views!',
    'Teaching me something new every day 📚',
    'Quality content as always! ✨',
    'I needed this today, thanks! ❤️',
    'Who else is watching this at 3am? 😅',
  ];

  for (let i = 0; i < 30; i++) {
    const user = createdUsers[Math.floor(Math.random() * createdUsers.length)];
    const video = createdVideos[Math.floor(Math.random() * createdVideos.length)];
    const content = commentTexts[Math.floor(Math.random() * commentTexts.length)];

    await prisma.comment.create({
      data: {
        videoId: video.id,
        userId: user.id,
        content,
        likeCount: Math.floor(Math.random() * 1000) + 10,
      },
    });
  }

  console.log('Database seeded successfully!');
  console.log(`Created ${createdUsers.length} users`);
  console.log(`Created ${createdVideos.length} videos`);
  console.log(`Created ${createdSounds.length} sounds`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
