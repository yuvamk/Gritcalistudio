import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize AI
const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;

// Conversation history to maintain context
let conversationHistory: { role: 'user' | 'assistant'; content: string }[] = [];

/**
 * Generate a chat response based on user message and previous conversation.
 */
export async function generateChatResponse(message: string): Promise<string> {
  try {
    if (!genAI) {
      return "AI service is currently unavailable. Please contact us at +91 80765 14331 or hello@gritcalistudio.com for assistance.";
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    // Add current user message to history
    conversationHistory.push({ role: 'user', content: message });

    // Build prompt including conversation history
    const historyText = conversationHistory
      .map(msg => `${msg.role === 'user' ? 'User' : 'AI'}: ${msg.content}`)
      .join('\n');

    const prompt = `
You are a helpful AI assistant for Gritcalistudio, a premium calisthenics and fitness studio in New Delhi, India.
Provide accurate, detailed, and encouraging responses about fitness, calisthenics, nutrition, and our services.

Studio Information:
- Location: 3, Westend Marg, beside Jugmug Thela, behind Kuldeep House, Saiyad ul Ajaib, Sainik Farm, New Delhi, Delhi 110030
- Phone: +91 80765 14331
- Email: hello@gritcalistudio.com
- Hours: Monday-Saturday 7 AM - 10 PM, Sunday Closed
- Services: Calisthenics classes, personal training, nutrition guidance, online classes
- Membership Plans: Basic ₹3,999/mo, Premium ₹7,999/mo, Elite ₹15,999/mo
- Expert trainers and state-of-the-art facilities

Conversation so far:
${historyText}

Respond in a friendly, helpful, and informative way. Include fitness tips, workout suggestions, or nutrition advice when appropriate.
If the user asks about booking or scheduling, direct them to contact the studio or visit the website.
Use Indian context and Rupees (₹) where relevant.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;

    // Save AI response in history
    const aiText = response.text();
    conversationHistory.push({ role: 'assistant', content: aiText });

    return aiText;
  } catch (error) {
    console.error('Error generating chat response:', error);
    return "I'm having trouble processing your request. Please contact us at +91 80765 14331 or hello@gritcalistudio.com";
  }
}

/**
 * Generate a personalized calisthenics workout plan.
 */
export async function generateWorkoutPlan(userPreferences: {
  fitnessLevel: string;
  goals: string[];
  availableTime: number;
  equipment: string[];
}): Promise<string> {
  try {
    if (!genAI) throw new Error('AI service unavailable');

    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-Pro' });

    const prompt = `
You are a professional calisthenics trainer.
Create a personalized workout plan for a user with the following preferences:
- Fitness Level: ${userPreferences.fitnessLevel}
- Goals: ${userPreferences.goals.join(', ')}
- Available Time: ${userPreferences.availableTime} minutes per session
- Equipment: ${userPreferences.equipment.join(', ')}

Please provide:
1. A structured workout plan with exercises
2. Sets and repetitions
3. Rest periods
4. Progression tips
5. Nutrition guidance
6. Safety considerations

Format the response in a clear, easy-to-follow structure.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generating workout plan:', error);
    throw new Error('Failed to generate workout plan');
  }
}

/**
 * Optional: Reset conversation history
 */
export function resetConversation() {
  conversationHistory = [];
}
