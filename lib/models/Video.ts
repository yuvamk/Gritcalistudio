import { ObjectId } from 'mongodb';

export interface Video {
  _id?: ObjectId;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl?: string;
  duration: number; // in seconds
  category: 'what-we-do' | 'workout' | 'tutorial' | 'testimonial';
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  tags: string[];
  isActive: boolean;
  viewCount: number;
  likes: number;
  order: number; // for sorting
  createdAt: Date;
  updatedAt: Date;
  createdBy: ObjectId;
}

export interface CreateVideoData {
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl?: string;
  duration: number;
  category: 'what-we-do' | 'workout' | 'tutorial' | 'testimonial';
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  tags: string[];
  order?: number;
}