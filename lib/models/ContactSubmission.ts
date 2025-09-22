import { ObjectId } from 'mongodb';

export interface ContactSubmission {
  _id?: ObjectId;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  status: 'new' | 'read' | 'responded' | 'closed';
  priority: 'low' | 'medium' | 'high';
  source: 'contact-form' | 'consultation-request' | 'chatbot';
  userAgent?: string;
  ipAddress?: string;
  createdAt: Date;
  updatedAt: Date;
  respondedAt?: Date;
  respondedBy?: ObjectId;
  response?: string;
}

export interface CreateContactSubmissionData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  source?: 'contact-form' | 'consultation-request' | 'chatbot';
}