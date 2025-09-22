import nodemailer from 'nodemailer';
import { ContactSubmission } from './models/ContactSubmission';

const transporter = nodemailer.createTransporter({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendContactNotification(submission: ContactSubmission) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.ADMIN_EMAIL,
    subject: `New Contact Form Submission: ${submission.subject}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #0b95da;">New Contact Form Submission</h2>
        
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0;">Contact Details</h3>
          <p><strong>Name:</strong> ${submission.name}</p>
          <p><strong>Email:</strong> ${submission.email}</p>
          ${submission.phone ? `<p><strong>Phone:</strong> ${submission.phone}</p>` : ''}
          <p><strong>Subject:</strong> ${submission.subject}</p>
          <p><strong>Source:</strong> ${submission.source}</p>
          <p><strong>Submitted:</strong> ${submission.createdAt.toLocaleString('en-IN')}</p>
        </div>
        
        <div style="background: #fff; padding: 20px; border: 1px solid #dee2e6; border-radius: 8px;">
          <h3 style="margin-top: 0;">Message</h3>
          <p style="white-space: pre-wrap;">${submission.message}</p>
        </div>
        
        <div style="margin-top: 20px; padding: 15px; background: #e3f2fd; border-radius: 8px;">
          <p style="margin: 0; color: #1976d2;">
            <strong>Action Required:</strong> Please respond to this inquiry within 24 hours.
            You can manage this submission from your admin dashboard.
          </p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Contact notification email sent successfully');
  } catch (error) {
    console.error('Error sending contact notification email:', error);
    throw error;
  }
}

export async function sendWelcomeEmail(user: { name: string; email: string }) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: user.email,
    subject: 'Welcome to Gritcalistudio - Your Fitness Journey Begins!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #0b95da, #14b8a6); padding: 40px 20px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px;">Welcome to Gritcalistudio!</h1>
          <p style="color: white; margin: 10px 0 0 0; opacity: 0.9;">Unleash Your Inner Strength</p>
        </div>
        
        <div style="padding: 30px 20px; background: white;">
          <h2 style="color: #333; margin-bottom: 20px;">Hello ${user.name}!</h2>
          
          <p>Thank you for joining Gritcalistudio! We're excited to be part of your fitness transformation journey.</p>
          
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #0b95da; margin-top: 0;">What's Next?</h3>
            <ul style="color: #666; line-height: 1.6;">
              <li>Complete your profile setup</li>
              <li>Browse our class schedules</li>
              <li>Book your first session</li>
              <li>Join our community forum</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.NEXTAUTH_URL}/dashboard" 
               style="background: #0b95da; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; display: inline-block;">
              Get Started
            </a>
          </div>
          
          <p style="color: #666; font-size: 14px;">
            If you have any questions, feel free to reach out to us at 
            <a href="mailto:hello@gritcalistudio.com">hello@gritcalistudio.com</a> 
            or call us at +91 80765 14331.
          </p>
        </div>
        
        <div style="background: #f8f9fa; padding: 20px; text-align: center; border-radius: 0 0 8px 8px;">
          <p style="margin: 0; color: #666; font-size: 12px;">
            © 2024 Gritcalistudio. All rights reserved.<br>
            3, Westend Marg, Saiyad ul Ajaib, Sainik Farm, New Delhi, Delhi 110030
          </p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Welcome email sent successfully');
  } catch (error) {
    console.error('Error sending welcome email:', error);
    throw error;
  }
}