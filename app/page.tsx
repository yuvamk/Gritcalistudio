'use client';

import { motion } from 'framer-motion';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { WorkoutAnimations } from '@/components/sections/workout-animations';
import { WhatWeDo } from '@/components/sections/what-we-do';
import { Trainers } from '@/components/sections/trainers';
import { Classes } from '@/components/sections/classes';
import { Pricing } from '@/components/sections/pricing';
import { Testimonials } from '@/components/sections/testimonials';
import { Newsletter } from '@/components/sections/newsletter';
import { Contact } from '@/components/sections/contact';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ChatBot } from '@/components/chat/chatbot';
import { ScrollToTop } from '@/components/ui/scroll-to-top';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <motion.section
        initial="initial"
        animate="animate"
        variants={fadeInUp}
      >
        <Hero />
      </motion.section>

      {/* About Section */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="py-16 md:py-24"
      >
        <About />
      </motion.section>

      {/* What We Do Section */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="py-16 md:py-24"
      >
        <WhatWeDo />
      </motion.section>

      {/* Workout Animations Section */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="py-16 md:py-24 bg-gradient-to-b from-transparent to-black/5 dark:to-white/5"
      >
        <WorkoutAnimations />
      </motion.section>

      {/* Trainers Section */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="py-16 md:py-24"
      >
        <Trainers />
      </motion.section>

      {/* Classes Section */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="py-16 md:py-24 bg-gradient-to-b from-transparent to-primary/5"
      >
        <Classes />
      </motion.section>

      {/* Pricing Section */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="py-16 md:py-24"
      >
        <Pricing />
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="py-16 md:py-24 bg-gradient-to-b from-transparent to-secondary/5"
      >
        <Testimonials />
      </motion.section>

      {/* Newsletter Section */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="py-16 md:py-24"
      >
        <Newsletter />
      </motion.section>

      {/* Contact Section */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="py-16 md:py-24"
      >
        <Contact />
      </motion.section>

      <Footer />
      
      {/* Floating Elements */}
      <ChatBot />
      <ScrollToTop />
    </div>
  );
}