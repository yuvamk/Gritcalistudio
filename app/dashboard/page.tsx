'use client';

import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { 
  User, 
  Calendar, 
  TrendingUp, 
  Target, 
  Clock,
  Award,
  Activity,
  Settings,
  Video,
  Play,
  Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LiveClass {
  _id: string;
  title: string;
  instructor: string;
  scheduledDate: string;
  scheduledTime: string;
  duration: number;
  status: 'scheduled' | 'live' | 'completed';
  meetingLink?: string;
  category: string;
  difficulty: string;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [liveClasses, setLiveClasses] = useState<LiveClass[]>([]);

  useEffect(() => {
    if (!user) {
      router.push('/auth/login');
      return;
    }
    
    // Fetch user's assigned live classes
    fetchUserLiveClasses();
  }, [user, router]);

  const fetchUserLiveClasses = async () => {
    // Mock data - in real app, this would fetch from API based on user ID
    const mockClasses: LiveClass[] = [
      {
        _id: '1',
        title: 'Morning Strength Training',
        instructor: 'Arjun Sharma',
        scheduledDate: '2024-01-25',
        scheduledTime: '09:00',
        duration: 60,
        status: 'scheduled',
        meetingLink: 'https://meet.google.com/abc-defg-hij',
        category: 'strength',
        difficulty: 'intermediate'
      },
      {
        _id: '2',
        title: 'Evening Flexibility Flow',
        instructor: 'Priya Patel',
        scheduledDate: '2024-01-25',
        scheduledTime: '18:00',
        duration: 45,
        status: 'scheduled',
        meetingLink: 'https://meet.google.com/xyz-uvwx-yz',
        category: 'flexibility',
        difficulty: 'all-levels'
      }
    ];
    
    setLiveClasses(mockClasses);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const stats = [
    { label: 'Workouts Completed', value: '24', icon: Activity, color: 'text-green-500' },
    { label: 'Current Streak', value: '7 days', icon: TrendingUp, color: 'text-blue-500' },
    { label: 'Goals Achieved', value: '3/5', icon: Target, color: 'text-purple-500' },
    { label: 'Total Hours', value: '18.5', icon: Clock, color: 'text-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome back, {user.name}!
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Here's your fitness progress overview
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {stat.value}
                  </p>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg mb-8"
        >
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button className="btn-primary">
              <Calendar className="w-4 h-4 mr-2" />
              Book a Class
            </Button>
            <Button variant="outline">
              <Activity className="w-4 h-4 mr-2" />
              Start Workout
            </Button>
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Update Profile
            </Button>
          </div>
        </motion.div>

        {/* Live Classes Section */}
        {liveClasses.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg mb-8"
          >
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <Video className="w-5 h-5 mr-2 text-primary" />
              Your Live Classes
            </h2>
            <div className="space-y-4">
              {liveClasses.map((liveClass) => (
                <div key={liveClass._id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {liveClass.title}
                      </h3>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600 dark:text-gray-400">
                        <div className="flex items-center">
                          <Users className="w-4 h-4 mr-1" />
                          {liveClass.instructor}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {new Date(liveClass.scheduledDate).toLocaleDateString()}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {liveClass.scheduledTime} ({liveClass.duration}min)
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium">
                          {liveClass.category}
                        </span>
                        <span className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs">
                          {liveClass.difficulty}
                        </span>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          liveClass.status === 'live' ? 'bg-green-100 text-green-800' :
                          liveClass.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {liveClass.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      {liveClass.status === 'live' && liveClass.meetingLink && (
                        <Button 
                          className="btn-primary"
                          onClick={() => window.open(liveClass.meetingLink, '_blank')}
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Join Live
                        </Button>
                      )}
                      {liveClass.status === 'scheduled' && (
                        <Button variant="outline">
                          <Calendar className="w-4 h-4 mr-2" />
                          Add to Calendar
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
        >
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Recent Activity
          </h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Award className="w-5 h-5 text-yellow-500" />
              <span className="text-gray-700 dark:text-gray-300">
                Completed "Beginner Calisthenics" class
              </span>
              <span className="text-sm text-gray-500">2 hours ago</span>
            </div>
            <div className="flex items-center space-x-3">
              <Target className="w-5 h-5 text-green-500" />
              <span className="text-gray-700 dark:text-gray-300">
                Achieved weekly workout goal
              </span>
              <span className="text-sm text-gray-500">1 day ago</span>
            </div>
            <div className="flex items-center space-x-3">
              <TrendingUp className="w-5 h-5 text-blue-500" />
              <span className="text-gray-700 dark:text-gray-300">
                Started 7-day workout streak
              </span>
              <span className="text-sm text-gray-500">1 week ago</span>
            </div>
            {liveClasses.length > 0 && (
              <div className="flex items-center space-x-3">
                <Video className="w-5 h-5 text-primary" />
                <span className="text-gray-700 dark:text-gray-300">
                  Enrolled in {liveClasses.length} upcoming live class{liveClasses.length > 1 ? 'es' : ''}
                </span>
                <span className="text-sm text-gray-500">Today</span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}