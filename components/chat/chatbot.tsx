'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const predefinedResponses = {
  greeting: [
    "Hi there! Welcome to Gritcalistudio! I'm here to help you with your fitness journey. How can I assist you today?",
    "Hello! Great to see you at Gritcalistudio! I'm your AI fitness assistant. What would you like to know?",
    "Hey! Ready to unleash your inner strength? I'm here to help with any questions about our programs, classes, or calisthenics in general!"
  ],
  classes: [
    "We offer amazing classes for all levels! Our most popular ones include:\n\n• Beginner Calisthenics with Emma Wilson\n• Advanced Skills Workshop with Alex Rodriguez\n• Flexibility & Mobility with Sarah Chen\n• Strength Conditioning with Marcus Johnson\n\nWould you like to know more about any specific class?",
    "Great question! We have 6 different class types ranging from beginner to advanced levels. Each class is 45-60 minutes and led by certified trainers. You can book classes through your member dashboard!"
  ],
  pricing: [
    "We have three membership tiers:\n\n💫 Basic ($49/month) - Group classes + AI support\n👑 Premium ($99/month) - Personal training + nutrition\n⚡ Elite ($199/month) - Unlimited everything!\n\nAll plans include our 30-day money-back guarantee. Which one interests you?",
    "Our pricing is designed to fit every budget and goal! The Premium plan is our most popular choice. Would you like me to help you choose the best plan for your fitness goals?"
  ],
  workouts: [
    "Our workout library includes:\n\n🎯 Push-up progressions\n💪 Pull-up mastery\n🤸 Handstand training\n⚡ Core strengthening\n🏃 HIIT circuits\n\nEach workout comes with video tutorials and step-by-step instructions. What type of workout are you most interested in?",
    "We have over 100+ video workouts with detailed animations! From beginner bodyweight exercises to advanced calisthenics skills. Our AI creates personalized workout plans based on your goals and progress."
  ],
  nutrition: [
    "Nutrition is crucial for your fitness success! Our Premium and Elite members get:\n\n🥗 Personalized meal plans\n📊 Macro tracking guidance\n🛒 Shopping lists\n👨‍⚕️ Nutritionist consultations\n\nWould you like to know more about our nutrition coaching?",
    "Great question! Proper nutrition accelerates your results. We provide science-based nutrition guidance that complements your calisthenics training perfectly."
  ]
};

const quickActions = [
  { text: "Tell me about classes", key: "classes" },
  { text: "What are the prices?", key: "pricing" },
  { text: "Show me workouts", key: "workouts" },
  { text: "Nutrition help", key: "nutrition" },
];

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Show initial popup after 3 seconds
    const timer = setTimeout(() => {
      if (!isOpen && messages.length === 0) {
        addBotMessage(getRandomResponse('greeting'));
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [isOpen, messages.length]);

  const getRandomResponse = (category: keyof typeof predefinedResponses) => {
    const responses = predefinedResponses[category];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const addBotMessage = (text: string) => {
    const message: Message = {
      id: Date.now().toString(),
      text,
      isUser: false,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, message]);
  };

  const addUserMessage = (text: string) => {
    const message: Message = {
      id: Date.now().toString(),
      text,
      isUser: true,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, message]);
  };

  const getBotResponse = (userMessage: string): string => {
    // This will now use the API
    return "I'm processing your message...";
  };

  const handleSendMessage = () => {
    if (inputMessage.trim() === '') return;

    addUserMessage(inputMessage);
    setInputMessage('');
    setIsTyping(true);

    // Call the chatbot API
    fetch('/api/chatbot', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: inputMessage,
        context: 'general-inquiry',
      }),
    })
    .then(response => response.json())
    .then(data => {
      addBotMessage(data.response);
      setIsTyping(false);
    })
    .catch(error => {
      console.error('Chatbot error:', error);
      addBotMessage("I apologize, but I'm having trouble processing your request right now. Please feel free to contact us directly at +91 80765 14331 or hello@gritcalistudio.com for immediate assistance.");
      setIsTyping(false);
    });
  };

  const handleQuickAction = (actionKey: string) => {
    const response = getRandomResponse(actionKey as keyof typeof predefinedResponses);
    addBotMessage(response);
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-16 h-16 bg-gradient-to-r from-primary to-secondary text-white rounded-full shadow-lg flex items-center justify-center no-print"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative"
            >
              <MessageCircle size={24} />
              {messages.length === 0 && (
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full"
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-6 z-40 w-80 md:w-96 h-[32rem] bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden no-print"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-secondary p-4 text-white">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="font-semibold">Grit AI Assistant</h3>
                  <p className="text-xs opacity-80">Here to help 24/7</p>
                </div>
                <div className="ml-auto flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 h-80">
              {messages.length === 0 && (
                <div className="text-center text-gray-500 dark:text-gray-400">
                  <Bot className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p className="text-sm">Ask me anything about Gritcalistudio!</p>
                  
                  {/* Quick Actions */}
                  <div className="mt-4 space-y-2">
                    {quickActions.map((action, index) => (
                      <motion.button
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => handleQuickAction(action.key)}
                        className="block w-full text-left p-2 text-sm bg-gray-100 dark:bg-gray-700 hover:bg-primary/10 rounded-lg transition-colors"
                      >
                        {action.text}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}
              
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-2 max-w-[85%] ${message.isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.isUser 
                        ? 'bg-primary text-white' 
                        : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300'
                    }`}>
                      {message.isUser ? <User size={16} /> : <Bot size={16} />}
                    </div>
                    
                    <div className={`px-4 py-2 rounded-2xl ${
                      message.isUser 
                        ? 'bg-primary text-white' 
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
                    }`}>
                      <p className="text-sm whitespace-pre-line">{message.text}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
              
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="flex items-start space-x-2">
                    <div className="w-8 h-8 bg-gray-200 dark:bg-gray-600 rounded-full flex items-center justify-center">
                      <Bot size={16} />
                    </div>
                    <div className="bg-gray-100 dark:bg-gray-700 px-4 py-2 rounded-2xl">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask me about classes, pricing, workouts..."
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-full focus:outline-none focus:ring-2 focus:ring-primary bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                />
                <Button
                  onClick={handleSendMessage}
                  size="sm"
                  className="btn-primary rounded-full w-10 h-10 p-0"
                >
                  <Send size={16} />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}