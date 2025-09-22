import { ObjectId } from 'mongodb';

export interface Class {
  _id?: ObjectId;
  name: string;
  description: string;
  instructor: string;
  instructorId?: ObjectId;
  duration: number; // in minutes
  capacity: number;
  enrolled: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'all-levels';
  category: 'strength' | 'flexibility' | 'cardio' | 'core' | 'full-body';
  schedule: {
    dayOfWeek: number; // 0-6 (Sunday-Saturday)
    time: string; // HH:MM format
  }[];
  price: number;
  imageUrl?: string;
  videoUrl?: string;
  isOnline: boolean;
  isActive: boolean;
  requirements?: string[];
  benefits?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateClassData {
  name: string;
  description: string;
  instructor: string;
  duration: number;
  capacity: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'all-levels';
  category: 'strength' | 'flexibility' | 'cardio' | 'core' | 'full-body';
  schedule: {
    dayOfWeek: number;
    time: string;
  }[];
  price: number;
  isOnline: boolean;
}