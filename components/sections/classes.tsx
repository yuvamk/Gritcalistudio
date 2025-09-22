'use client';

import { motion } from 'framer-motion';
import { Calendar, Clock, Users, MapPin, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const classes = [
  {
    id: 1,
    name: 'Beginner Calisthenics',
    instructor: 'Emma Wilson',
    duration: '45 min',
    capacity: 12,
    enrolled: 8,
    difficulty: 'Beginner',
    schedule: ['Mon 9:00 AM', 'Wed 6:00 PM', 'Fri 8:00 AM'],
    description: 'Perfect introduction to bodyweight exercises with focus on proper form and basic movements.',
    imageUrl: 'https://images.pexels.com/photos/3823489/pexels-photo-3823489.jpeg',
    rating: 4.8,
    price: 'Included',
  },
  {
    id: 2,
    name: 'Advanced Skills Workshop',
    instructor: 'Alex Rodriguez',
    duration: '60 min',
    capacity: 8,
    enrolled: 6,
    difficulty: 'Advanced',
    schedule: ['Tue 7:00 PM', 'Thu 7:00 PM', 'Sat 10:00 AM'],
    description: 'Master advanced movements like muscle-ups, handstand push-ups, and human flags.',
    imageUrl: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg',
    rating: 4.9,
    price: 'Premium',
  },
  {
    id: 3,
    name: 'Flexibility & Mobility',
    instructor: 'Sarah Chen',
    duration: '50 min',
    capacity: 15,
    enrolled: 12,
    difficulty: 'All Levels',
    schedule: ['Mon 6:00 PM', 'Wed 8:00 AM', 'Fri 6:00 PM'],
    description: 'Improve flexibility, mobility, and recovery through guided stretching and yoga flows.',
    imageUrl: 'https://images.pexels.com/photos/3823495/pexels-photo-3823495.jpeg',
    rating: 4.7,
    price: 'Included',
  },
  {
    id: 4,
    name: 'Strength Conditioning',
    instructor: 'Marcus Johnson',
    duration: '55 min',
    capacity: 10,
    enrolled: 9,
    difficulty: 'Intermediate',
    schedule: ['Tue 6:00 AM', 'Thu 6:00 PM', 'Sat 9:00 AM'],
    description: 'Build functional strength through compound movements and progressive overload.',
    imageUrl: 'https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg',
    rating: 4.8,
    price: 'Included',
  },
  {
    id: 5,
    name: 'HIIT Circuit Training',
    instructor: 'Alex Rodriguez',
    duration: '40 min',
    capacity: 15,
    enrolled: 11,
    difficulty: 'Intermediate',
    schedule: ['Mon 7:00 AM', 'Wed 7:00 PM', 'Fri 7:00 AM'],
    description: 'High-intensity interval training combining cardio and strength for maximum results.',
    imageUrl: 'https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg',
    rating: 4.9,
    price: 'Included',
  },
  {
    id: 6,
    name: 'Recovery & Restoration',
    instructor: 'Sarah Chen',
    duration: '45 min',
    capacity: 12,
    enrolled: 7,
    difficulty: 'All Levels',
    schedule: ['Sun 10:00 AM', 'Sun 4:00 PM'],
    description: 'Active recovery sessions focusing on mobility, breathwork, and muscle release.',
    imageUrl: 'https://images.pexels.com/photos/3823489/pexels-photo-3823489.jpeg',
    rating: 4.6,
    price: 'Included',
  },
];

const filters = ['All', 'Beginner', 'Intermediate', 'Advanced', 'All Levels'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function Classes() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedClass, setSelectedClass] = useState<number | null>(null);

  const filteredClasses = activeFilter === 'All' 
    ? classes 
    : classes.filter(cls => cls.difficulty === activeFilter);

  return (
    <section id="classes" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Our{' '}
            <span className="text-gradient">Fitness Classes</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Join our diverse range of classes designed for all fitness levels. From beginner-friendly 
            sessions to advanced skill workshops, we have something for everyone.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-primary text-white shadow-lg'
                  : 'bg-white/10 dark:bg-gray-800/50 text-gray-700 dark:text-gray-300 hover:bg-primary/20'
              }`}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        {/* Classes Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredClasses.map((classItem, index) => (
            <motion.div
              key={classItem.id}
              variants={itemVariants}
              className="group"
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative">
                  <img
                    src={classItem.imageUrl}
                    alt={classItem.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://images.pexels.com/photos/3823489/pexels-photo-3823489.jpeg';
                    }}
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {/* Class Info Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center justify-between">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        classItem.difficulty === 'Beginner' ? 'bg-green-500 text-white' :
                        classItem.difficulty === 'Intermediate' ? 'bg-yellow-500 text-white' :
                        classItem.difficulty === 'Advanced' ? 'bg-red-500 text-white' :
                        'bg-blue-500 text-white'
                      }`}>
                        {classItem.difficulty}
                      </span>
                      
                      <div className="flex items-center space-x-1 bg-white/20 backdrop-blur-sm rounded-full px-3 py-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-white text-sm font-medium">
                          {classItem.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {classItem.name}
                    </h3>
                    <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                      classItem.price === 'Premium' 
                        ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white'
                        : 'bg-primary/10 text-primary'
                    }`}>
                      {classItem.price}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                    {classItem.description}
                  </p>
                  
                  {/* Class Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <Users className="w-4 h-4 mr-2 text-primary" />
                      Instructor: {classItem.instructor}
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <Clock className="w-4 h-4 mr-2 text-primary" />
                      Duration: {classItem.duration}
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <Users className="w-4 h-4 mr-2 text-primary" />
                      Spots: {classItem.enrolled}/{classItem.capacity}
                    </div>
                  </div>
                  
                  {/* Schedule */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-primary" />
                      Schedule
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {classItem.schedule.map((time, timeIndex) => (
                        <span
                          key={timeIndex}
                          className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded"
                        >
                          {time}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 dark:text-gray-300 mb-1">
                      <span>Enrollment</span>
                      <span>{Math.round((classItem.enrolled / classItem.capacity) * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(classItem.enrolled / classItem.capacity) * 100}%` }}
                      />
                    </div>
                  </div>
                  
                  <Button 
                    className={`w-full group ${
                      classItem.enrolled >= classItem.capacity 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'btn-primary'
                    }`}
                    disabled={classItem.enrolled >= classItem.capacity}
                  >
                    {classItem.enrolled >= classItem.capacity ? 'Class Full' : 'Book Class'}
                    {classItem.enrolled < classItem.capacity && (
                      <motion.div
                        className="ml-2"
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        →
                      </motion.div>
                    )}
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Schedule Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16"
        >
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4 text-center">
              View Full Schedule
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 text-center max-w-2xl mx-auto">
              Check out our complete weekly schedule and book multiple classes to maximize your results.
            </p>
            <div className="flex justify-center">
              <Button size="lg" className="btn-primary text-lg px-8 py-4">
                <Calendar className="w-5 h-5 mr-2" />
                Open Full Schedule
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}