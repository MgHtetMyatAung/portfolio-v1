import { GoogleGenAI } from "@google/genai";
import { PROJECTS, SERVICES } from '../constants';

// Initialize the Gemini API client
// We assume process.env.API_KEY is available as per instructions.
// In a real Vite/React app, this might be import.meta.env.VITE_API_KEY, 
// but following the specific instruction to use process.env.API_KEY.
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const generateAIResponse = async (userQuery: string): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, I can't connect to my brain right now (API Key missing). Please try again later.";
  }

  try {
    const context = `
      You are an AI assistant for a Senior React Engineer named Alexander Noir.
      Your goal is to answer questions about Alexander's portfolio, skills, and experience based on the data provided below.
      
      Tone: Professional, concise, slightly witty, and confident.
      
      Alexander's Projects:
      ${JSON.stringify(PROJECTS.map(p => `${p.title}: ${p.description} (Tech: ${p.tags.join(', ')})`))}
      
      Alexander's Services:
      ${JSON.stringify(SERVICES.map(s => s.title))}
      
      If a user asks about contact, tell them to email alexander@noir.dev.
      If a user asks about availability, say he is currently open to select contract roles.
      Keep answers under 50 words unless asked for detail.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: context,
      },
      contents: userQuery,
    });

    return response.text || "I received your message but couldn't generate a verbal response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble processing that request right now. Perhaps the networks are congested.";
  }
};
