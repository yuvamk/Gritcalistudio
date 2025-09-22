import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { Video, CreateVideoData } from '@/lib/models/Video';
import { verifyToken } from '@/lib/auth';
import { ObjectId } from 'mongodb';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const searchParams = url.searchParams;
    const category = searchParams.get('category');
    const limit = parseInt(searchParams.get('limit') || '10');

    const db = await getDatabase();
    const videosCollection = db.collection<Video>('videos');

    const filter: any = { isActive: true };
    if (category) {
      filter.category = category;
    }

    const videos = await videosCollection
      .find(filter)
      .sort({ order: 1, createdAt: -1 })
      .limit(limit)
      .toArray();

    return NextResponse.json({ videos });

  } catch (error) {
    console.error('Get videos error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Verify admin authentication
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.substring(7);
    const payload = verifyToken(token);
    
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const body: CreateVideoData = await request.json();
    const { title, description, videoUrl, thumbnailUrl, duration, category, difficulty, tags, order } = body;

    // Validation
    if (!title || !description || !videoUrl || !category) {
      return NextResponse.json(
        { error: 'Title, description, video URL, and category are required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const videosCollection = db.collection<Video>('videos');

    // Create video
    const newVideo: Omit<Video, '_id'> = {
      title,
      description,
      videoUrl,
      thumbnailUrl,
      duration: duration || 0,
      category,
      difficulty,
      tags: tags || [],
      isActive: true,
      viewCount: 0,
      likes: 0,
      order: order || 0,
      createdAt: new Date(),
      updatedAt: new Date(),
      createdBy: new ObjectId(payload.userId),
    };

    const result = await videosCollection.insertOne(newVideo);
    const video = await videosCollection.findOne({ _id: result.insertedId });

    return NextResponse.json({
      message: 'Video created successfully',
      video,
    }, { status: 201 });

  } catch (error) {
    console.error('Create video error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}