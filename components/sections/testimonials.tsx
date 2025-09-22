'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Software Engineer',
    location: 'Bangalore, Karnataka',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
    rating: 5,
    text: "Gritcalistudio transformed my entire approach to fitness. The personalized workouts fit perfectly with my busy schedule, and I've gained strength I never thought possible. The community support is incredible!",
    achievement: 'Lost 25lbs in 4 months',
    beforeAfter: {
      before: 'Couldn\'t do a single pull-up',
      after: 'Now doing 15 consecutive pull-ups'
    }
  },
  {
    id: 2,
    name: 'Rahul Kumar',
    role: 'Business Analyst',
    location: 'Mumbai, Maharashtra',
    image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
    rating: 5,
    text: "As an analyst, I spend most of my day sitting. Gritcalistudio's programs helped me build functional strength and fix my posture. The video tutorials are so detailed and easy to follow.",
    achievement: 'Improved posture & flexibility',
    beforeAfter: {
      before: 'Chronic back pain from desk work',
      after: 'Pain-free and more energetic'
    }
  },
  {
    id: 3,
    name: 'Anjali Patel',
    role: 'Fitness Enthusiast',
    location: 'Ahmedabad, Gujarat',
    image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg',
    rating: 5,
    text: "Even as a fitness enthusiast, I learned so much from Gritcalistudio. The scientific approach and progression tracking helped me achieve movements I've been working on for years.",
    achievement: 'Mastered advanced calisthenics',
    beforeAfter: {
      before: 'Struggled with muscle-ups',
      after: 'Teaching others advanced skills'
    }
  },
  {
    id: 4,
    name: 'Arjun Mehta',
    role: 'Business Owner',
    location: 'Delhi, NCR',
    image: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg',
    rating: 5,
    text: "The time-efficient workouts fit perfectly into my busy schedule. In just 30 minutes, 3 times a week, I've built more muscle and strength than years of traditional gym training.",
    achievement: 'Built lean muscle mass',
    beforeAfter: {
      before: 'No time for long gym sessions',
      after: 'Consistent results in minimal time'
    }
  },
  {
    id: 5,
    name: 'Kavya Singh',
    role: 'College Student',
    location: 'Pune, Maharashtra',
    image: 'https://images.pexels.com/photos/1181684/pexels-photo-1181684.jpeg',
    rating: 5,
    text: "The student-friendly pricing and home workouts saved my fitness routine. The chatbot helped me stay motivated during stressful exam periods. Highly recommend!",
    achievement: 'Maintained fitness through college',
    beforeAfter: {
      before: 'Lost fitness during studies',
      after: 'Stronger than ever before'
    }
  },
  {
    id: 6,
    name: 'Rohan Joshi',
    role: 'Marketing Manager',
    location: 'Hyderabad, Telangana',
    image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg',
    rating: 5,
    text: "After years of inconsistent gym routines, I needed a new fitness approach. Gritcalistudio's structured programs pushed me to new limits and helped me achieve my fitness goals.",
    achievement: 'Achieved fitness consistency',
    beforeAfter: {
      before: 'Inconsistent workout routine',
      after: 'Disciplined fitness lifestyle'
    }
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

export function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.ceil(testimonials.length / 3));
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const getVisibleTestimonials = () => {
    const start = currentSlide * 3;
    return testimonials.slice(start, start + 3);
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50/50 to-transparent dark:from-gray-900/50 dark:to-transparent">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Success{' '}
            <span className="text-gradient">Stories</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Join thousands of members who have transformed their lives with Gritcalistudio. 
            Real people, real results, real transformations.
          </p>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
        >
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
              className="text-3xl md:text-4xl font-bold text-primary mb-2"
            >
              98%
            </motion.div>
            <div className="text-gray-600 dark:text-gray-300">Success Rate</div>
          </div>
          
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
              className="text-3xl md:text-4xl font-bold text-primary mb-2"
            >
              4.9
            </motion.div>
            <div className="text-gray-600 dark:text-gray-300">Average Rating</div>
          </div>
          
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
              className="text-3xl md:text-4xl font-bold text-primary mb-2"
            >
              10k+
            </motion.div>
            <div className="text-gray-600 dark:text-gray-300">Happy Members</div>
          </div>
          
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1, type: "spring", stiffness: 100 }}
              className="text-3xl md:text-4xl font-bold text-primary mb-2"
            >
              95%
            </motion.div>
            <div className="text-gray-600 dark:text-gray-300">Retention Rate</div>
          </div>
        </motion.div>

        {/* Testimonials Carousel */}
        <div 
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {getVisibleTestimonials().map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                variants={itemVariants}
                className="group"
              >
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 relative">
                  {/* Quote Icon */}
                  <div className="absolute -top-4 left-8 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <Quote className="w-4 h-4 text-white fill-current" />
                  </div>
                  
                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  {/* Testimonial Text */}
                  <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  
                  {/* Achievement Badge */}
                  <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4 mb-6">
                    <h4 className="font-semibold text-primary mb-2">
                      {testimonial.achievement}
                    </h4>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      <div className="mb-1">
                        <span className="font-medium">Before:</span> {testimonial.beforeAfter.before}
                      </div>
                      <div>
                        <span className="font-medium">After:</span> {testimonial.beforeAfter.after}
                      </div>
                    </div>
                  </div>
                  
                  {/* User Info */}
                  <div className="flex items-center">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.name)}&background=0b95da&color=fff`;
                      }}
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {testimonial.role}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-500">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Carousel Navigation */}
          <div className="flex justify-center mt-8 space-x-2">
            {[...Array(Math.ceil(testimonials.length / 3))].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentSlide === index 
                    ? 'bg-primary scale-125' 
                    : 'bg-gray-300 dark:bg-gray-600 hover:bg-primary/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary to-secondary rounded-3xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Write Your Success Story?
            </h3>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Join thousands of members who have already transformed their lives. 
              Start your journey today and become our next success story.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-primary font-bold px-8 py-4 rounded-xl text-lg hover:shadow-lg transition-all duration-300"
            >
              Start Your Transformation
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}