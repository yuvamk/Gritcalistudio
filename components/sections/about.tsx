'use client';

import { motion } from 'framer-motion';
import { Target, Users, Trophy, Zap, Heart, Star } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'Personalized Training',
    description: 'AI-powered workout plans tailored to your goals and fitness level',
  },
  {
    icon: Users,
    title: 'Community Support',
    description: 'Join a vibrant community of fitness enthusiasts and achieve together',
  },
  {
    icon: Trophy,
    title: 'Proven Results',
    description: 'Track your progress with advanced analytics and milestone celebrations',
  },
  {
    icon: Zap,
    title: 'Interactive Workouts',
    description: 'Engaging video tutorials and animations for perfect form',
  },
  {
    icon: Heart,
    title: 'Holistic Wellness',
    description: 'Complete approach to fitness including nutrition and recovery',
  },
  {
    icon: Star,
    title: 'Expert Guidance',
    description: '24/7 AI chatbot and certified trainers to support your journey',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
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

export function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-gradient-to-b from-transparent to-gray-50/50 dark:to-gray-900/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Why Choose{' '}
            <span className="text-gradient">Gritcalistudio</span>?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We're not just another gym. We're a revolutionary fitness platform that combines 
            cutting-edge technology with proven calisthenics methods to deliver extraordinary results. 
            Our innovative approach integrates AI-powered training, immersive video animations, 
            and a supportive community to create the ultimate fitness experience.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              <div className="card h-full hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                  className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center mb-6 group-hover:shadow-lg transition-all duration-300"
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </motion.div>
                
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 bg-gradient-to-r from-primary to-secondary rounded-3xl p-8 md:p-12 text-white"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
                className="text-3xl md:text-4xl font-bold mb-2"
              >
                98%
              </motion.div>
              <div className="text-sm md:text-base text-blue-100">Success Rate</div>
            </div>
            
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8, type: "spring", stiffness: 100 }}
                className="text-3xl md:text-4xl font-bold mb-2"
              >
                15k+
              </motion.div>
              <div className="text-sm md:text-base text-blue-100">Workouts Completed</div>
            </div>
            
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1, type: "spring", stiffness: 100 }}
                className="text-3xl md:text-4xl font-bold mb-2"
              >
                4.9
              </motion.div>
              <div className="text-sm md:text-base text-blue-100">Average Rating</div>
            </div>
            
            <div className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.2, type: "spring", stiffness: 100 }}
                className="text-3xl md:text-4xl font-bold mb-2"
              >
                24/7
              </motion.div>
              <div className="text-sm md:text-base text-blue-100">AI Support</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}