# Gritcalistudio - Premium Calisthenics & Fitness Platform

A comprehensive fitness platform built with Next.js, featuring an admin dashboard, AI-powered chatbot, video workouts, and complete user management system.

## 🚀 Features

### Frontend Features
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Interactive Animations**: Framer Motion animations throughout
- **Video Workouts**: Hover-to-play video cards with sound controls
- **AI Chatbot**: Gemini AI-powered fitness assistant
- **User Authentication**: Secure login/signup with JWT
- **Contact Forms**: Integrated with email notifications
- **Indian Localization**: Indian trainers, pricing in INR, local address

### Admin Dashboard
- **User Management**: View, edit, and manage all users
- **Class Management**: Create and manage fitness classes
- **Video Management**: Upload and organize workout videos
- **Contact Submissions**: View and respond to user inquiries
- **Analytics Dashboard**: Real-time statistics and insights
- **Content Management**: Manage "What We Do" section videos

### Backend Features
- **MongoDB Integration**: Robust data storage
- **Email Notifications**: NodeMailer integration
- **AI Integration**: Gemini API for chatbot responses
- **Secure Authentication**: JWT-based auth system
- **RESTful APIs**: Well-structured API endpoints

## 🛠 Tech Stack

- **Frontend**: Next.js 13+, React, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express.js (API routes in Next.js)
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT, bcryptjs
- **AI**: Google Gemini API
- **Email**: NodeMailer
- **Animations**: Framer Motion
- **UI Components**: Radix UI, shadcn/ui

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd gritcalistudio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your environment variables:
   ```env
   # Database
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/gritcalistudio
   
   # Authentication
   JWT_SECRET=your-super-secret-jwt-key
   NEXTAUTH_SECRET=your-nextauth-secret
   NEXTAUTH_URL=http://localhost:3000
   
   # Email (NodeMailer)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   ADMIN_EMAIL=admin@gritcalistudio.com
   
   # AI Integration
   GEMINI_API_KEY=your-gemini-api-key
   
   # Analytics
   GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗄 Database Setup

### MongoDB Collections

The application uses the following MongoDB collections:

1. **users**: User accounts and profiles
2. **classes**: Fitness class information
3. **videos**: Video content for workouts and "What We Do" section
4. **contact_submissions**: Contact form submissions
5. **pricing_plans**: Membership pricing information

### Sample Data

To populate your database with sample data, you can use the MongoDB shell or a GUI tool like MongoDB Compass.

## 🔐 Admin Access

To create an admin user:

1. Sign up normally through the website
2. In your MongoDB database, update the user's role:
   ```javascript
   db.users.updateOne(
     { email: "admin@example.com" },
     { $set: { role: "admin" } }
   )
   ```
3. Login and access the admin dashboard at `/admin`

## 📱 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get contact submissions (admin only)

### Videos
- `GET /api/videos` - Get videos by category
- `POST /api/videos` - Create new video (admin only)

### Chatbot
- `POST /api/chatbot` - Get AI response

## 🎨 Customization

### Styling
- Colors and themes are defined in `tailwind.config.ts`
- Global styles in `app/globals.css`
- Component-specific styles use Tailwind classes

### Content
- Update contact information in `components/sections/contact.tsx`
- Modify trainer profiles in `components/sections/trainers.tsx`
- Update testimonials in `components/sections/testimonials.tsx`

### Videos
- Default videos are defined in `components/sections/what-we-do.tsx`
- Admin can add/manage videos through the dashboard

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms
The application can be deployed on any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📧 Email Configuration

For production, configure email settings:

1. **Gmail**: Use App Passwords for authentication
2. **SendGrid**: Professional email service
3. **AWS SES**: Scalable email service

## 🔒 Security Features

- **JWT Authentication**: Secure token-based auth
- **Password Hashing**: bcryptjs for password security
- **Input Validation**: Server-side validation
- **CORS Protection**: Configured for security
- **Rate Limiting**: Prevent API abuse (implement as needed)

## 📊 Analytics

Google Analytics 4 is integrated for tracking:
- Page views
- User interactions
- Conversion tracking
- Custom events

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Check your connection string
   - Ensure IP whitelist includes your server
   - Verify database user permissions

2. **Email Not Sending**
   - Check SMTP credentials
   - Verify app password for Gmail
   - Check firewall settings

3. **Gemini API Errors**
   - Verify API key is correct
   - Check API quotas and limits
   - Ensure proper error handling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support and questions:
- Email: hello@gritcalistudio.com
- Phone: +91 80765 14331
- Address: 3, Westend Marg, Saiyad ul Ajaib, Sainik Farm, New Delhi, Delhi 110030

## 🙏 Acknowledgments

- **Next.js Team** for the amazing framework
- **Vercel** for hosting and deployment
- **MongoDB** for database services
- **Google** for Gemini AI API
- **Pexels** for stock images
- **Tailwind CSS** for styling framework# Gritcalistudio
