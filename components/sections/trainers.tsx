'use client';

import { motion } from 'framer-motion';
import { Star, Award, Users, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const trainers = [
  {
    name: 'Arjun Sharma',
    specialty: 'Calisthenics Master',
    experience: '8+ Years',
    rating: 4.9,
    students: 500,
    imageUrl: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
    certifications: ['NASM-CPT', 'Calisthenics Coach', 'Nutrition Specialist'],
    achievements: ['Former Gymnast', '10x Competition Winner', 'YouTube 100K+'],
    bio: 'Arjun specializes in bodyweight movements and has helped hundreds of students master advanced calisthenics skills.',
  },
  {
    name: 'Priya Patel',
    specialty: 'Flexibility & Mobility',
    experience: '6+ Years',
    rating: 4.8,
    students: 350,
    imageUrl: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg',
    certifications: ['Yoga Alliance RYT-500', 'Movement Specialist', 'Pilates Instructor'],
    achievements: ['Former Dancer', 'Mobility Expert', 'Workshop Leader'],
    bio: 'Priya combines yoga, pilates, and mobility work to help students achieve optimal movement patterns.',
  },
  {
    name: 'Vikram Singh',
    specialty: 'Strength Training',
    experience: '10+ Years',
    rating: 4.9,
    students: 600,
    imageUrl: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg',
    certifications: ['CSCS', 'StrongFirst SFG', 'FMS Level 2'],
    achievements: ['Powerlifting Champion', 'Military Training', 'Author'],
    bio: 'Vikram brings military precision and powerlifting expertise to create incredibly effective strength programs.',
  },
  {
    name: 'Ananya Gupta',
    specialty: 'Beginner Programs',
    experience: '5+ Years',
    rating: 4.8,
    students: 400,
    imageUrl: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
    certifications: ['ACE-CPT', 'Corrective Exercise', 'Behavior Change'],
    achievements: ['Transformation Coach', 'Motivational Speaker', 'Wellness Expert'],
    bio: 'Ananya specializes in helping complete beginners build confidence and develop sustainable fitness habits.',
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

export function Trainers() {
  return (
    <section id="trainers" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Meet Our{' '}
            <span className="text-gradient">Expert Trainers</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Learn from the best in the industry. Our certified trainers bring years of experience 
            and proven results to help you achieve your fitness goals faster and safer.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {trainers.map((trainer, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="md:flex">
                  <div className="md:w-1/3 relative">
                    <img
                      src={trainer.imageUrl}
                      alt={trainer.name}
                      className="w-full h-64 md:h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(trainer.name)}&background=0b95da&color=fff&size=400`;
                      }}
                    />
                    
                    {/* Rating Badge */}
                    <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full px-3 py-1">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">
                          {trainer.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="md:w-2/3 p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {trainer.name}
                      </h3>
                      <span className="text-primary font-semibold bg-primary/10 px-3 py-1 rounded-full text-sm">
                        {trainer.specialty}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {trainer.bio}
                    </p>
                    
                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-primary" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          {trainer.experience}
                        </span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4 text-primary" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          {trainer.students} students
                        </span>
                      </div>
                    </div>
                    
                    {/* Certifications */}
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                        <Award className="w-4 h-4 mr-2 text-primary" />
                        Certifications
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {trainer.certifications.map((cert, certIndex) => (
                          <span
                            key={certIndex}
                            className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded"
                          >
                            {cert}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Achievements */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                        Key Achievements
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {trainer.achievements.map((achievement, achIndex) => (
                          <span
                            key={achIndex}
                            className="text-xs bg-primary/10 text-primary px-2 py-1 rounded"
                          >
                            {achievement}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <Button className="w-full btn-primary group">
                      <a href="#contact" className="flex items-center justify-center w-full">
                        Schedule Consultation
                      </a>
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
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to Train with the Best?
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Our trainers are here to guide you every step of the way. Book a consultation 
              to discuss your goals and create a personalized training plan.
            </p>
            <Button size="lg" className="btn-primary text-lg px-8 py-4">
              Schedule Consultation
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}