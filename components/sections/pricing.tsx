'use client';

import { motion } from 'framer-motion';
import { Check, Zap, Crown, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const plans = [
  {
    name: 'Basic',
    price: 3999,
    period: 'month',
    description: 'Perfect for getting started with calisthenics',
    icon: Star,
    features: [
      'Access to all group classes',
      'Basic training plan',
      '24/7 Chatbot Support',
      'Progress tracking',
      'Mobile app access',
      'Community forum access',
    ],
    notIncluded: [
      'Personal training sessions',
      'Nutrition coaching',
      'Advanced video content',
    ],
    buttonText: 'Start Basic Plan',
    popular: false,
    color: 'from-gray-400 to-gray-600',
  },
  {
    name: 'Premium',
    price: 7999,
    period: 'month',
    description: 'The most popular choice for serious fitness enthusiasts',
    icon: Crown,
    features: [
      'Everything in Basic',
      'Personalized training plan with animations & videos',
      'Nutrition guidance & meal plans',
      '24/7 Chatbot & Trainer Support',
      '1-on-1 monthly coaching call',
      'Advanced progress analytics',
      'Premium video content library',
      'Priority class booking',
      'Custom workout builder',
    ],
    notIncluded: [
      'Unlimited personal training',
      'Competition prep coaching',
    ],
    buttonText: 'Start Premium Plan',
    popular: true,
    color: 'from-primary to-secondary',
  },
  {
    name: 'Elite',
    price: 15999,
    period: 'month',
    description: 'Complete transformation with unlimited support',
    icon: Zap,
    features: [
      'Everything in Premium',
      'Unlimited personal training sessions',
      'Weekly 1-on-1 coaching calls',
      'Custom meal prep service',
      'Competition preparation',
      'VIP community access',
      'Early access to new features',
      '24/7 direct trainer messaging',
      'Body composition analysis',
      'Supplement recommendations',
    ],
    notIncluded: [],
    buttonText: 'Start Elite Plan',
    popular: false,
    color: 'from-yellow-400 to-orange-500',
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

export function Pricing() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <section id="pricing" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Choose Your{' '}
            <span className="text-gradient">Fitness Journey</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            Start with any plan and upgrade anytime. All plans include our core features 
            with increasing levels of personalization and support.
          </p>

          {/* Billing Toggle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center bg-gray-100 dark:bg-gray-800 rounded-full p-1 mb-8"
          >
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                billingPeriod === 'monthly'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 relative ${
                billingPeriod === 'yearly'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-md'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              Yearly
              <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                Save 20%
              </span>
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`group relative ${
                plan.popular ? 'md:-mt-4 md:scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-primary to-secondary text-white px-6 py-2 rounded-full text-sm font-medium shadow-lg">
                  Most Popular
                </div>
              )}
              
              <div className={`relative bg-white dark:bg-gray-800 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${
                plan.popular ? 'ring-2 ring-primary' : ''
              }`}>
                {/* Gradient Background */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${plan.color}`} />
                
                <div className="p-8">
                  {/* Plan Header */}
                  <div className="text-center mb-8">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${plan.color} text-white mb-4`}>
                      <plan.icon className="w-8 h-8" />
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {plan.name}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                      {plan.description}
                    </p>
                    
                    <div className="flex items-baseline justify-center">
                      <span className="text-5xl font-bold text-gray-900 dark:text-white">
                        ₹{billingPeriod === 'yearly' ? Math.round(plan.price * 0.8) : plan.price.toLocaleString()}
                      </span>
                      <span className="text-gray-600 dark:text-gray-400 ml-2">
                        /{billingPeriod === 'yearly' ? 'year' : plan.period}
                      </span>
                    </div>
                    
                    {billingPeriod === 'yearly' && (
                      <p className="text-green-500 text-sm mt-2 font-medium">
                        Save ₹{(plan.price * 12 - Math.round(plan.price * 0.8) * 12).toLocaleString()} annually
                      </p>
                    )}
                  </div>
                  
                  {/* Features */}
                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center">
                        <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300 text-sm">
                          {feature}
                        </span>
                      </div>
                    ))}
                    
                    {plan.notIncluded.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center opacity-50">
                        <div className="w-5 h-5 mr-3 flex-shrink-0 flex items-center justify-center">
                          <div className="w-3 h-3 rounded-full border-2 border-gray-400" />
                        </div>
                        <span className="text-gray-500 dark:text-gray-400 text-sm line-through">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  {/* CTA Button */}
                  <Button
                    className={`w-full text-center py-4 rounded-xl font-semibold text-base transition-all duration-300 transform hover:scale-105 group ${
                      plan.popular 
                        ? 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg' 
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {plan.buttonText}
                    <motion.div
                      className="ml-2 inline-block"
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
        </motion.div>

        {/* Money Back Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 px-6 py-3 rounded-full">
            <Check className="w-5 h-5 mr-2" />
            30-day money-back guarantee on all plans
          </div>
        </motion.div>
      </div>
    </section>
  );
}