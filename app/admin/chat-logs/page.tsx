'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  User, 
  Bot, 
  Search, 
  Filter, 
  Calendar,
  Clock,
  Eye,
  Download
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ChatMessage {
  _id: string;
  userId: string;
  userName: string;
  userEmail: string;
  message: string;
  response: string;
  timestamp: string;
  category: 'general' | 'workout' | 'nutrition' | 'technical' | 'billing';
  sentiment: 'positive' | 'neutral' | 'negative';
  resolved: boolean;
}

interface ChatSession {
  userId: string;
  userName: string;
  userEmail: string;
  totalMessages: number;
  lastMessageDate: string;
  messages: ChatMessage[];
}

const mockChatMessages: ChatMessage[] = [
  {
    _id: '1',
    userId: '1',
    userName: 'Priya Sharma',
    userEmail: 'priya.sharma@email.com',
    message: 'Hi! I want to know about the best exercises for weight loss. Can you help me create a workout plan?',
    response: 'Hello Priya! I\'d be happy to help you with weight loss exercises. For effective weight loss, I recommend combining cardio and strength training. Here\'s a beginner-friendly plan...',
    timestamp: '2024-01-20T10:30:00Z',
    category: 'workout',
    sentiment: 'positive',
    resolved: true
  },
  {
    _id: '2',
    userId: '1',
    userName: 'Priya Sharma',
    userEmail: 'priya.sharma@email.com',
    message: 'That sounds great! How many times per week should I do these exercises?',
    response: 'For optimal results, I recommend 3-4 times per week with rest days in between. This allows your muscles to recover while maintaining consistency...',
    timestamp: '2024-01-20T10:35:00Z',
    category: 'workout',
    sentiment: 'positive',
    resolved: true
  },
  {
    _id: '3',
    userId: '2',
    userName: 'Rahul Kumar',
    userEmail: 'rahul.kumar@email.com',
    message: 'I\'m having trouble accessing my premium content. The videos won\'t load properly.',
    response: 'I\'m sorry to hear you\'re experiencing technical issues. Let me help you troubleshoot this. First, please try clearing your browser cache...',
    timestamp: '2024-01-19T14:20:00Z',
    category: 'technical',
    sentiment: 'negative',
    resolved: false
  },
  {
    _id: '4',
    userId: '3',
    userName: 'Anjali Patel',
    userEmail: 'anjali.patel@email.com',
    message: 'What should I eat before and after my workouts for better results?',
    response: 'Great question! Pre-workout nutrition should focus on easily digestible carbs and some protein about 30-60 minutes before exercise...',
    timestamp: '2024-01-18T16:45:00Z',
    category: 'nutrition',
    sentiment: 'positive',
    resolved: true
  },
  {
    _id: '5',
    userId: '2',
    userName: 'Rahul Kumar',
    userEmail: 'rahul.kumar@email.com',
    message: 'Can I upgrade my membership plan? What are the differences between plans?',
    response: 'Absolutely! You can upgrade anytime. Here are the key differences between our plans: Basic includes group classes and basic support...',
    timestamp: '2024-01-17T11:15:00Z',
    category: 'billing',
    sentiment: 'neutral',
    resolved: true
  }
];

export default function ChatLogsPage() {
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sentimentFilter, setSentimentFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [showChatDetails, setShowChatDetails] = useState(false);

  // Group messages by user
  const chatSessions: ChatSession[] = chatMessages.reduce((sessions: ChatSession[], message) => {
    const existingSession = sessions.find(s => s.userId === message.userId);
    
    if (existingSession) {
      existingSession.messages.push(message);
      existingSession.totalMessages++;
      if (new Date(message.timestamp) > new Date(existingSession.lastMessageDate)) {
        existingSession.lastMessageDate = message.timestamp;
      }
    } else {
      sessions.push({
        userId: message.userId,
        userName: message.userName,
        userEmail: message.userEmail,
        totalMessages: 1,
        lastMessageDate: message.timestamp,
        messages: [message]
      });
    }
    
    return sessions;
  }, []);

  const filteredMessages = chatMessages.filter(message => {
    const matchesSearch = message.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.response.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || message.category === categoryFilter;
    const matchesSentiment = sentimentFilter === 'all' || message.sentiment === sentimentFilter;
    return matchesSearch && matchesCategory && matchesSentiment;
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'workout': return 'bg-blue-100 text-blue-800';
      case 'nutrition': return 'bg-green-100 text-green-800';
      case 'technical': return 'bg-red-100 text-red-800';
      case 'billing': return 'bg-yellow-100 text-yellow-800';
      case 'general': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'bg-green-100 text-green-800';
      case 'neutral': return 'bg-gray-100 text-gray-800';
      case 'negative': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const totalMessages = chatMessages.length;
  const unresolvedMessages = chatMessages.filter(m => !m.resolved).length;
  const averageResponseTime = '2.5 min'; // Mock data
  const satisfactionRate = '94%'; // Mock data

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Chat Logs & Support
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Monitor user conversations and chatbot interactions
          </p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Logs
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Total Messages</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalMessages}</p>
            </div>
            <MessageSquare className="w-8 h-8 text-primary" />
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Unresolved</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{unresolvedMessages}</p>
            </div>
            <Clock className="w-8 h-8 text-red-500" />
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Avg Response Time</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{averageResponseTime}</p>
            </div>
            <Bot className="w-8 h-8 text-green-500" />
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Satisfaction Rate</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{satisfactionRate}</p>
            </div>
            <User className="w-8 h-8 text-yellow-500" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search messages, users, or responses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          
          <div className="flex gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="all">All Categories</option>
              <option value="workout">Workout</option>
              <option value="nutrition">Nutrition</option>
              <option value="technical">Technical</option>
              <option value="billing">Billing</option>
              <option value="general">General</option>
            </select>
            
            <select
              value={sentimentFilter}
              onChange={(e) => setSentimentFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="all">All Sentiments</option>
              <option value="positive">Positive</option>
              <option value="neutral">Neutral</option>
              <option value="negative">Negative</option>
            </select>
          </div>
        </div>
      </div>

      {/* Chat Sessions Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* User Sessions List */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              User Chat Sessions
            </h3>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {chatSessions.map((session) => (
              <div
                key={session.userId}
                className={`p-4 border-b border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 ${
                  selectedUser === session.userId ? 'bg-primary/10' : ''
                }`}
                onClick={() => {
                  setSelectedUser(session.userId);
                  setShowChatDetails(true);
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                      {session.userName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {session.userName}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {session.totalMessages} messages
                      </div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(session.lastMessageDate).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Messages List */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Messages
            </h3>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {filteredMessages.map((message) => (
              <div key={message._id} className="p-4 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-semibold">
                      {message.userName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {message.userName}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {new Date(message.timestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(message.category)}`}>
                      {message.category}
                    </span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getSentimentColor(message.sentiment)}`}>
                      {message.sentiment}
                    </span>
                  </div>
                </div>
                
                {/* User Message */}
                <div className="mb-3">
                  <div className="flex items-start space-x-2">
                    <User className="w-4 h-4 text-gray-400 mt-1" />
                    <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 max-w-md">
                      <p className="text-sm text-gray-900 dark:text-white">
                        {message.message}
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Bot Response */}
                <div className="mb-3">
                  <div className="flex items-start space-x-2">
                    <Bot className="w-4 h-4 text-primary mt-1" />
                    <div className="bg-primary/10 rounded-lg p-3 max-w-md">
                      <p className="text-sm text-gray-900 dark:text-white">
                        {message.response}
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className={`text-xs ${message.resolved ? 'text-green-600' : 'text-red-600'}`}>
                    {message.resolved ? '✓ Resolved' : '⚠ Needs attention'}
                  </div>
                  <Button size="sm" variant="outline">
                    <Eye className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Details Modal */}
      {showChatDetails && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Chat History: {chatSessions.find(s => s.userId === selectedUser)?.userName}
              </h2>
              <Button
                variant="outline"
                onClick={() => setShowChatDetails(false)}
              >
                ✕
              </Button>
            </div>
            
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {chatSessions.find(s => s.userId === selectedUser)?.messages.map((message) => (
                <div key={message._id} className="space-y-3">
                  {/* User Message */}
                  <div className="flex justify-end">
                    <div className="bg-primary text-white rounded-lg p-3 max-w-md">
                      <p className="text-sm">{message.message}</p>
                      <p className="text-xs opacity-75 mt-1">
                        {new Date(message.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  
                  {/* Bot Response */}
                  <div className="flex justify-start">
                    <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3 max-w-md">
                      <p className="text-sm text-gray-900 dark:text-white">{message.response}</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex space-x-2">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(message.category)}`}>
                            {message.category}
                          </span>
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getSentimentColor(message.sentiment)}`}>
                            {message.sentiment}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 flex justify-end">
              <Button variant="outline" onClick={() => setShowChatDetails(false)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}