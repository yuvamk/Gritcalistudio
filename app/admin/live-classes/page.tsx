'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  Users, 
  Video, 
  Plus, 
  Edit, 
  Trash2,
  Play,
  User,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LiveClass {
  _id: string;
  title: string;
  description: string;
  instructor: string;
  scheduledDate: string;
  scheduledTime: string;
  duration: number; // in minutes
  maxParticipants: number;
  enrolledUsers: string[];
  assignedUsers: string[]; // Specific users assigned by admin
  status: 'scheduled' | 'live' | 'completed' | 'cancelled';
  meetingLink?: string;
  recordingUrl?: string;
  category: 'strength' | 'flexibility' | 'cardio' | 'core' | 'full-body';
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'all-levels';
  createdAt: string;
}

interface User {
  _id: string;
  name: string;
  email: string;
  membershipPlan?: string;
}

const mockUsers: User[] = [
  { _id: '1', name: 'Priya Sharma', email: 'priya.sharma@email.com', membershipPlan: 'premium' },
  { _id: '2', name: 'Rahul Kumar', email: 'rahul.kumar@email.com', membershipPlan: 'basic' },
  { _id: '3', name: 'Anjali Patel', email: 'anjali.patel@email.com', membershipPlan: 'elite' },
];

const mockLiveClasses: LiveClass[] = [
  {
    _id: '1',
    title: 'Morning Strength Training',
    description: 'High-intensity strength training session focusing on upper body',
    instructor: 'Arjun Sharma',
    scheduledDate: '2024-01-25',
    scheduledTime: '09:00',
    duration: 60,
    maxParticipants: 15,
    enrolledUsers: ['1', '2'],
    assignedUsers: ['1', '2', '3'],
    status: 'scheduled',
    meetingLink: 'https://meet.google.com/abc-defg-hij',
    category: 'strength',
    difficulty: 'intermediate',
    createdAt: '2024-01-20'
  },
  {
    _id: '2',
    title: 'Evening Flexibility Flow',
    description: 'Relaxing flexibility and mobility session',
    instructor: 'Priya Patel',
    scheduledDate: '2024-01-25',
    scheduledTime: '18:00',
    duration: 45,
    maxParticipants: 20,
    enrolledUsers: ['3'],
    assignedUsers: ['1'],
    status: 'scheduled',
    meetingLink: 'https://meet.google.com/xyz-uvwx-yz',
    category: 'flexibility',
    difficulty: 'all-levels',
    createdAt: '2024-01-20'
  }
];

export default function LiveClassesPage() {
  const [liveClasses, setLiveClasses] = useState<LiveClass[]>(mockLiveClasses);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedClass, setSelectedClass] = useState<LiveClass | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [newClass, setNewClass] = useState({
    title: '',
    description: '',
    instructor: '',
    scheduledDate: '',
    scheduledTime: '',
    duration: 60,
    maxParticipants: 15,
    assignedUsers: [] as string[],
    category: 'strength' as LiveClass['category'],
    difficulty: 'intermediate' as LiveClass['difficulty'],
    meetingLink: ''
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'live': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleCreateClass = () => {
    const newLiveClass: LiveClass = {
      _id: Date.now().toString(),
      ...newClass,
      enrolledUsers: [],
      status: 'scheduled',
      createdAt: new Date().toISOString()
    };
    
    setLiveClasses([...liveClasses, newLiveClass]);
    setShowCreateModal(false);
    setNewClass({
      title: '',
      description: '',
      instructor: '',
      scheduledDate: '',
      scheduledTime: '',
      duration: 60,
      maxParticipants: 15,
      assignedUsers: [],
      category: 'strength',
      difficulty: 'intermediate',
      meetingLink: ''
    });
  };

  const handleUserSelection = (userId: string) => {
    setNewClass(prev => ({
      ...prev,
      assignedUsers: prev.assignedUsers.includes(userId)
        ? prev.assignedUsers.filter(id => id !== userId)
        : [...prev.assignedUsers, userId]
    }));
  };

  const filteredClasses = liveClasses.filter(cls =>
    cls.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cls.instructor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Live Classes Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Schedule and manage live classes for users
          </p>
        </div>
        <Button 
          className="btn-primary"
          onClick={() => setShowCreateModal(true)}
        >
          <Plus className="w-4 h-4 mr-2" />
          Schedule New Class
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Total Classes</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{liveClasses.length}</p>
            </div>
            <Calendar className="w-8 h-8 text-primary" />
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Scheduled</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {liveClasses.filter(c => c.status === 'scheduled').length}
              </p>
            </div>
            <Clock className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Live Now</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {liveClasses.filter(c => c.status === 'live').length}
              </p>
            </div>
            <Video className="w-8 h-8 text-green-500" />
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Total Participants</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {liveClasses.reduce((sum, c) => sum + c.enrolledUsers.length, 0)}
              </p>
            </div>
            <Users className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search classes by title or instructor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>
      </div>

      {/* Classes List */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Class Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Schedule
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Participants
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredClasses.map((liveClass) => (
                <tr key={liveClass._id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {liveClass.title}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        Instructor: {liveClass.instructor}
                      </div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {liveClass.category} • {liveClass.difficulty}
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span>{new Date(liveClass.scheduledDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2 mt-1">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>{liveClass.scheduledTime} ({liveClass.duration}min)</span>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span>{liveClass.enrolledUsers.length}/{liveClass.maxParticipants}</span>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Assigned: {liveClass.assignedUsers.length} users
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(liveClass.status)}`}>
                      {liveClass.status.toUpperCase()}
                    </span>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      {liveClass.status === 'scheduled' && (
                        <Button size="sm" className="btn-primary">
                          <Play className="w-4 h-4" />
                        </Button>
                      )}
                      <Button size="sm" variant="outline">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Class Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Schedule New Live Class
              </h2>
              <Button
                variant="outline"
                onClick={() => setShowCreateModal(false)}
              >
                ✕
              </Button>
            </div>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Class Title
                  </label>
                  <input
                    type="text"
                    value={newClass.title}
                    onChange={(e) => setNewClass({...newClass, title: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Enter class title"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Instructor
                  </label>
                  <input
                    type="text"
                    value={newClass.instructor}
                    onChange={(e) => setNewClass({...newClass, instructor: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="Instructor name"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  value={newClass.description}
                  onChange={(e) => setNewClass({...newClass, description: e.target.value})}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Class description"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    value={newClass.scheduledDate}
                    onChange={(e) => setNewClass({...newClass, scheduledDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Time
                  </label>
                  <input
                    type="time"
                    value={newClass.scheduledTime}
                    onChange={(e) => setNewClass({...newClass, scheduledTime: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Duration (minutes)
                  </label>
                  <input
                    type="number"
                    value={newClass.duration}
                    onChange={(e) => setNewClass({...newClass, duration: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    min="15"
                    max="180"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Category
                  </label>
                  <select
                    value={newClass.category}
                    onChange={(e) => setNewClass({...newClass, category: e.target.value as LiveClass['category']})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="strength">Strength</option>
                    <option value="flexibility">Flexibility</option>
                    <option value="cardio">Cardio</option>
                    <option value="core">Core</option>
                    <option value="full-body">Full Body</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Difficulty
                  </label>
                  <select
                    value={newClass.difficulty}
                    onChange={(e) => setNewClass({...newClass, difficulty: e.target.value as LiveClass['difficulty']})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                    <option value="all-levels">All Levels</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Max Participants
                  </label>
                  <input
                    type="number"
                    value={newClass.maxParticipants}
                    onChange={(e) => setNewClass({...newClass, maxParticipants: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    min="1"
                    max="50"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Meeting Link
                </label>
                <input
                  type="url"
                  value={newClass.meetingLink}
                  onChange={(e) => setNewClass({...newClass, meetingLink: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="https://meet.google.com/..."
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Assign to Specific Users
                </label>
                <div className="max-h-40 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-3">
                  {users.map((user) => (
                    <div key={user._id} className="flex items-center space-x-3 py-2">
                      <input
                        type="checkbox"
                        checked={newClass.assignedUsers.includes(user._id)}
                        onChange={() => handleUserSelection(user._id)}
                        className="rounded border-gray-300 text-primary focus:ring-primary"
                      />
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-semibold">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {user.name}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            {user.email} • {user.membershipPlan}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="mt-8 flex justify-end space-x-4">
              <Button variant="outline" onClick={() => setShowCreateModal(false)}>
                Cancel
              </Button>
              <Button className="btn-primary" onClick={handleCreateClass}>
                Schedule Class
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}