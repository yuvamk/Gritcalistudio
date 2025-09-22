import { ObjectId } from 'mongodb';

export interface User {
  _id?: ObjectId;
  name: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  phone?: string;
  dateOfBirth?: Date;
  membershipPlan?: 'basic' | 'premium' | 'elite';
  membershipStartDate?: Date;
  membershipEndDate?: Date;
  isActive: boolean;
  profileImage?: string;
  preferences?: {
    fitnessGoals: string[];
    experienceLevel: 'beginner' | 'intermediate' | 'advanced';
    preferredWorkoutTime: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserData {
  name: string;
  email: string;
  password: string;
  role?: 'user' | 'admin';
  phone?: string;
}