'use client';

import { motion } from 'framer-motion';
import { 
  Users, 
  Calendar, 
  DollarSign, 
  MessageSquare, 
  TrendingUp, 
  Activity,
  Clock,
  Star
} from 'lucide-react';
import { useEffect, useState } from 'react';

interface DashboardStats {
  totalUsers: number;
  totalClasses: number;
  totalRevenue: number;
  pendingMessages: number;
  activeMembers: number;
  todayClasses: number;
  averageRating: number;
  growthRate: number;
}

const StatCard = ({ 
  title, 
  value, 
  icon: Icon, 
  change, 
  color = 'primary' 
}: {
  title: string;
  value: string | number;
  icon: any;
  change?: string;
  color?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
          {title}
        </p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
          {value}
        </p>
        {change && (
          <p className={`text-sm mt-1 ${
            change.startsWith('+') ? 'text-green-600' : 'text-red-600'
          }`}>
            {change}
          </p>
        )}
      </div>
      <div className={`w-12 h-12 bg-${color}/10 rounded-lg flex items-center justify-center`}>
        <Icon className={`w-6 h-6 text-${color}`} />
      </div>
    </div>
  </motion.div>
);

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 1247,
    totalClasses: 45,
    totalRevenue: 2850000,
    pendingMessages: 12,
    activeMembers: 892,
    todayClasses: 8,
    averageRating: 4.8,
    growthRate: 15.3,
  });

  const [recentActivities] = useState([
    {
      id: 1,
      type: 'user_signup',
      message: 'New user Priya Sharma signed up for Premium plan',
      time: '2 minutes ago',
      icon: Users,
    },
    {
      id: 2,
      type: 'class_booking',
      message: 'Advanced Calisthenics class is now fully booked',
      time: '15 minutes ago',
      icon: Calendar,
    },
    {
      id: 3,
      type: 'contact_form',
      message: 'New consultation request from Rahul Kumar',
      time: '1 hour ago',
      icon: MessageSquare,
    },
    {
      id: 4,
      type: 'payment',
      message: 'Payment of ₹7,999 received from Anjali Patel',
      time: '2 hours ago',
      icon: DollarSign,
    },
  ]);

  useEffect(() => {
    // Fetch real stats from API
    const fetchStats = async () => {
      try {
        // This would be actual API calls
        // const response = await fetch('/api/admin/stats');
        // const data = await response.json();
        // setStats(data);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      }
    };

    fetchStats();
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Dashboard Overview
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-2">
          Welcome to your admin dashboard. Here's what's happening today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={stats.totalUsers.toLocaleString()}
          icon={Users}
          change={`+${stats.growthRate}% this month`}
          color="primary"
        />
        <StatCard
          title="Active Classes"
          value={stats.totalClasses}
          icon={Calendar}
          change="+3 new this week"
          color="secondary"
        />
        <StatCard
          title="Monthly Revenue"
          value={formatCurrency(stats.totalRevenue)}
          icon={DollarSign}
          change="+12.5% from last month"
          color="green-500"
        />
        <StatCard
          title="Pending Messages"
          value={stats.pendingMessages}
          icon={MessageSquare}
          change="-2 from yesterday"
          color="orange-500"
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Active Members"
          value={stats.activeMembers}
          icon={Activity}
          color="blue-500"
        />
        <StatCard
          title="Today's Classes"
          value={stats.todayClasses}
          icon={Clock}
          color="purple-500"
        />
        <StatCard
          title="Average Rating"
          value={stats.averageRating}
          icon={Star}
          color="yellow-500"
        />
        <StatCard
          title="Growth Rate"
          value={`${stats.growthRate}%`}
          icon={TrendingUp}
          color="green-500"
        />
      </div>

      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
        >
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
            Recent Activities
          </h2>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <activity.icon className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-gray-900 dark:text-white text-sm">
                    {activity.message}
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
        >
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <button className="w-full text-left p-3 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors">
              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5 text-primary" />
                <span className="text-gray-900 dark:text-white">Add New User</span>
              </div>
            </button>
            <button className="w-full text-left p-3 bg-secondary/10 hover:bg-secondary/20 rounded-lg transition-colors">
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-secondary" />
                <span className="text-gray-900 dark:text-white">Create New Class</span>
              </div>
            </button>
            <button className="w-full text-left p-3 bg-green-500/10 hover:bg-green-500/20 rounded-lg transition-colors">
              <div className="flex items-center space-x-3">
                <MessageSquare className="w-5 h-5 text-green-500" />
                <span className="text-gray-900 dark:text-white">View Messages</span>
              </div>
            </button>
            <button className="w-full text-left p-3 bg-orange-500/10 hover:bg-orange-500/20 rounded-lg transition-colors">
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-5 h-5 text-orange-500" />
                <span className="text-gray-900 dark:text-white">View Analytics</span>
              </div>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}