'use client';

import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

const workoutVideos = [
  {
    title: 'Push-up Mastery',
    description: 'Perfect your push-up form with detailed breakdowns',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-doing-push-ups-on-a-mat-4835-large.mp4',
    duration: '2:30',
    difficulty: 'Beginner',
    category: 'Upper Body',
  },
  {
    title: 'Core Crusher',
    description: 'Intensive ab workout for core strength',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-doing-sit-ups-in-a-gym-4836-large.mp4',
    duration: '3:45',
    difficulty: 'Intermediate',
    category: 'Core',
  },
  {
    title: 'Full Body Flow',
    description: 'Dynamic movement sequence',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-doing-push-ups-on-a-mat-4835-large.mp4',
    duration: '4:20',
    difficulty: 'Advanced',
    category: 'Full Body',
  },
  {
    title: 'Flexibility Focus',
    description: 'Improve mobility and range of motion',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-doing-sit-ups-in-a-gym-4836-large.mp4',
    duration: '5:15',
    difficulty: 'All Levels',
    category: 'Flexibility',
  },
];

const photoAnimations = [
  {
    title: 'Pull-up Progression',
    imageUrl: 'https://images.pexels.com/photos/416717/pexels-photo-416717.jpeg',
    steps: ['Dead Hang', 'Negative Reps', 'Assisted Pull-ups', 'Full Pull-up'],
  },
  {
    title: 'Handstand Journey',
    imageUrl: 'https://images.pexels.com/photos/3823489/pexels-photo-3823489.jpeg',
    steps: ['Wall Holds', 'Kick-ups', 'Free Balance', 'Advanced Holds'],
  },
  {
    title: 'Muscle-up Mastery',
    imageUrl: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg',
    steps: ['Ring Rows', 'High Pull-ups', 'Transition', 'Full Muscle-up'],
  },
];

export function WorkoutAnimations() {
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Interactive{' '}
            <span className="text-gradient">Workout Animations</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Master every movement with our comprehensive video tutorials and step-by-step photo guides. 
            Each workout is professionally filmed with multiple angles and detailed form breakdowns.
          </p>
        </motion.div>

        {/* Video Workouts */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8"
          >
            Video Workouts
          </motion.h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {workoutVideos.map((video, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group"
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="relative">
                    <video
                      className="w-full h-64 object-cover"
                      poster={`https://images.pexels.com/photos/${1000000 + index}/pexels-photo-${1000000 + index}.jpeg`}
                      muted
                      loop
                      onPlay={() => setPlayingVideo(index)}
                      onPause={() => setPlayingVideo(null)}
                    >
                      <source src={video.videoUrl} type="video/mp4" />
                    </video>
                    
                    {/* Video Overlay Controls */}
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className="flex space-x-4">
                        <Button
                          size="sm"
                          className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 rounded-full w-12 h-12 p-0"
                          onClick={() => {
                            const video = document.querySelectorAll('video')[index] as HTMLVideoElement;
                            if (video.paused) {
                              video.play();
                            } else {
                              video.pause();
                            }
                          }}
                        >
                          {playingVideo === index ? <Pause size={20} /> : <Play size={20} />}
                        </Button>
                        
                        <Button
                          size="sm"
                          className="bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 rounded-full w-12 h-12 p-0"
                          onClick={() => {
                            const video = document.querySelectorAll('video')[index] as HTMLVideoElement;
                            video.currentTime = 0;
                          }}
                        >
                          <RotateCcw size={20} />
                        </Button>
                      </div>
                    </div>
                    
                    {/* Video Info Overlay */}
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                        {video.duration}
                      </span>
                    </div>
                    
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        video.difficulty === 'Beginner' ? 'bg-green-500 text-white' :
                        video.difficulty === 'Intermediate' ? 'bg-yellow-500 text-white' :
                        video.difficulty === 'Advanced' ? 'bg-red-500 text-white' :
                        'bg-blue-500 text-white'
                      }`}>
                        {video.difficulty}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {video.title}
                      </h4>
                      <span className="text-sm text-primary font-medium bg-primary/10 px-3 py-1 rounded-full">
                        {video.category}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {video.description}
                    </p>
                    
                    <Button className="w-full btn-primary group">
                      Start Workout
                      <motion.div
                        className="ml-2"
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        →
                      </motion.div>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Photo Progressions */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8"
          >
            Step-by-Step Photo Guides
          </motion.h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {photoAnimations.map((animation, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group"
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <img
                      src={animation.imageUrl}
                      alt={animation.title}
                      className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    <div className="absolute bottom-4 left-4">
                      <h4 className="text-xl font-bold text-white">
                        {animation.title}
                      </h4>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="space-y-3">
                      {animation.steps.map((step, stepIndex) => (
                        <motion.div
                          key={stepIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: stepIndex * 0.1 }}
                          className="flex items-center space-x-3"
                        >
                          <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                            {stepIndex + 1}
                          </div>
                          <span className="text-gray-700 dark:text-gray-300">
                            {step}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                    
                    <Button variant="outline" className="w-full mt-6 group">
                      View Full Progression
                      <motion.div
                        className="ml-2"
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        →
                      </motion.div>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}