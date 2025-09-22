import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { sendContactNotification } from '@/lib/email';
import { ContactSubmission, CreateContactSubmissionData } from '@/lib/models/ContactSubmission';

export async function POST(request: NextRequest) {
  try {
    const body: CreateContactSubmissionData = await request.json();
    const { name, email, phone, subject, message, source = 'contact-form' } = body;

    // Validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Name, email, subject, and message are required' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const contactCollection = db.collection<ContactSubmission>('contact_submissions');

    // Get client info
    const userAgent = request.headers.get('user-agent') || '';
    const forwarded = request.headers.get('x-forwarded-for');
    const ipAddress = forwarded ? forwarded.split(',')[0] : request.ip || 'unknown';

    // Create submission
    const newSubmission: Omit<ContactSubmission, '_id'> = {
      name,
      email,
      phone,
      subject,
      message,
      status: 'new',
      priority: 'medium',
      source,
      userAgent,
      ipAddress,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await contactCollection.insertOne(newSubmission);
    const submission = await contactCollection.findOne({ _id: result.insertedId });

    if (!submission) {
      return NextResponse.json(
        { error: 'Failed to create submission' },
        { status: 500 }
      );
    }

    // Send notification email to admin
    try {
      await sendContactNotification(submission);
    } catch (emailError) {
      console.error('Failed to send notification email:', emailError);
      // Don't fail the submission if email fails
    }

    return NextResponse.json({
      message: 'Your message has been sent successfully. We will get back to you within 24 hours.',
      submissionId: submission._id,
    }, { status: 201 });

  } catch (error) {
    console.error('Contact submission error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // This endpoint is for admin use only
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Add proper auth verification here
    const db = await getDatabase();
    const contactCollection = db.collection<ContactSubmission>('contact_submissions');

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const status = searchParams.get('status');

    const filter: any = {};
    if (status && status !== 'all') {
      filter.status = status;
    }

    const submissions = await contactCollection
      .find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .toArray();

    const total = await contactCollection.countDocuments(filter);

    return NextResponse.json({
      submissions,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });

  } catch (error) {
    console.error('Get contact submissions error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}