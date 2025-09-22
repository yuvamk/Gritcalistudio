'use client';

import { motion } from 'framer-motion';
import { Play, Volume2, VolumeX } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface VideoData {
  _id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl?: string;
  duration: number;
  tags: string[];
}

const defaultVideos: VideoData[] = [
  {
    _id: '1',
    title: 'Strength Training Mastery',
    description: 'Build functional strength through progressive calisthenics movements and bodyweight exercises.',
    videoUrl: 'https://www.youtube.com/watch?v=WauyidJ8k_4&list=RDWauyidJ8k_4&start_radio=1',
    thumbnailUrl: 'https://www.youtube.com/watch?v=WauyidJ8k_4&list=RDWauyidJ8k_4&start_radio=1',
    duration: 180,
    tags: ['strength', 'calisthenics', 'bodyweight'],
  },
  {
    _id: '2',
    title: 'Flexibility & Mobility',
    description: 'Improve your range of motion and prevent injuries with our comprehensive flexibility programs.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-doing-sit-ups-in-a-gym-4836-large.mp4',
    thumbnailUrl: 'https://images.pexels.com/photos/3823495/pexels-photo-3823495.jpeg',
    duration: 240,
    tags: ['flexibility', 'mobility', 'recovery'],
  },
  {
    _id: '3',
    title: 'Advanced Skills Training',
    description: 'Master advanced calisthenics skills like handstands, muscle-ups, and human flags with expert guidance.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-doing-push-ups-on-a-mat-4835-large.mp4',
    thumbnailUrl: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg',
    duration: 300,
    tags: ['advanced', 'skills', 'handstand'],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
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

export function WhatWeDo() {
  const [videos, setVideos] = useState<VideoData[]>(defaultVideos);
  const [hoveredVideo, setHoveredVideo] = useState<string | null>(null);
  const [mutedVideos, setMutedVideos] = useState<Set<string>>(new Set());
  const videoRefs = useRef<{ [key: string]: HTMLVideoElement | null }>({});

  useEffect(() => {
    // Fetch videos from API
    const fetchVideos = async () => {
      try {
        const response = await fetch('/api/videos?category=what-we-do&limit=3');
        if (response.ok) {
          const data = await response.json();
          if (data.videos && data.videos.length > 0) {
            setVideos(data.videos);
          }
        }
      } catch (error) {
        console.error('Failed to fetch videos:', error);
        // Keep default videos if API fails
      }
    };

    fetchVideos();
  }, []);

  const handleVideoHover = (videoId: string, isHovering: boolean) => {
    setHoveredVideo(isHovering ? videoId : null);
    const video = videoRefs.current[videoId];
    
    if (video) {
      if (isHovering) {
        video.currentTime = 0;
        video.play().catch(console.error);
      } else {
        video.pause();
        video.currentTime = 0;
      }
    }
  };

  const toggleMute = (videoId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    const video = videoRefs.current[videoId];
    
    if (video) {
      video.muted = !video.muted;
      setMutedVideos(prev => {
        const newSet = new Set(prev);
        if (video.muted) {
          newSet.add(videoId);
        } else {
          newSet.delete(videoId);
        }
        return newSet;
      });
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-transparent to-gray-50/50 dark:to-gray-900/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            What{' '}
            <span className="text-gradient">We Do</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Discover our comprehensive approach to fitness through expertly crafted programs 
            designed to transform your body and mind. Each program is tailored to deliver 
            exceptional results while keeping you engaged and motivated.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {videos.map((video, index) => (
            <motion.div
              key={video._id}
              variants={itemVariants}
              className="group relative"
              onMouseEnter={() => handleVideoHover(video._id, true)}
              onMouseLeave={() => handleVideoHover(video._id, false)}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2">
                {/* Video Container */}
                <div className="relative aspect-video bg-gray-900">
                  <video
                    ref={(el) => (videoRefs.current[video._id] = el)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    muted={mutedVideos.has(video._id)}
                    loop
                    playsInline
                    poster={video.thumbnailUrl}
                  >
                    <source src={video.videoUrl} type="video/mp4" />
                  </video>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Play Button (visible when not hovering) */}
                  <motion.div
                    initial={{ opacity: 1 }}
                    animate={{ opacity: hoveredVideo === video._id ? 0 : 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 text-white ml-1" />
                    </div>
                  </motion.div>

                  {/* Video Controls (visible when hovering) */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredVideo === video._id ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute top-4 right-4 flex space-x-2"
                  >
                    <button
                      onClick={(e) => toggleMute(video._id, e)}
                      className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                    >
                      {mutedVideos.has(video._id) ? (
                        <VolumeX className="w-5 h-5" />
                      ) : (
                        <Volume2 className="w-5 h-5" />
                      )}
                    </button>
                  </motion.div>

                  {/* Duration Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                      {formatDuration(video.duration)}
                    </span>
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                      {video.title}
                    </h3>
                    <p className="text-gray-200 text-sm md:text-base mb-4 line-clamp-2">
                      {video.description}
                    </p>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {video.tags.slice(0, 3).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="bg-primary/20 text-primary-light px-2 py-1 rounded-full text-xs font-medium backdrop-blur-sm"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Hover Effect Border */}
                <motion.div
                  initial={{ scale: 1, opacity: 0 }}
                  animate={{ 
                    scale: hoveredVideo === video._id ? 1.02 : 1,
                    opacity: hoveredVideo === video._id ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 border-2 border-primary rounded-2xl pointer-events-none"
                />
              </div>

              {/* Card Footer */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="mt-6 text-center"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-primary to-secondary text-white font-semibold px-6 py-3 rounded-xl hover:shadow-lg transition-all duration-300"
                >
                  Learn More
                </motion.button>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to Experience the Difference?
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of members who have transformed their lives through our proven methods. 
              Your fitness journey starts with a single step.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-primary to-secondary text-white font-bold px-8 py-4 rounded-xl text-lg hover:shadow-lg transition-all duration-300"
            >
              Start Your Journey Today
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}