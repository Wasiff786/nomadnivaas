import { GoogleGenAI, Type } from "@google/genai";
import { AIRecommendation } from "../types";

// NOTE: We access process.env safely to avoid crashes in browser environments where 'process' is undefined.
const getApiKey = () => {
  if (typeof process !== 'undefined' && process.env && process.env.API_KEY) {
    return process.env.API_KEY;
  }
  return '';
};

export const getTravelRecommendation = async (vibe: string, language: 'en' | 'hi'): Promise<AIRecommendation | null> => {
  const apiKey = getApiKey();
  
  if (!apiKey) {
    console.warn("Gemini API Key is missing.");
    return {
      destination: "Mock Destination (API Key Missing)",
      reason: "Please provide a valid API key to get real AI suggestions. (process.env.API_KEY not found)",
      suggestedActivities: ["Check settings", "Add API Key"]
    };
  }

  // Initialize client here to prevent module-level crashes and ensure fresh key usage
  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    User wants a travel recommendation based on this vibe: "${vibe}".
    Language: ${language === 'hi' ? 'Hindi' : 'English'}.
    Suggest a specific destination in India.
    Provide the response in JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            destination: { type: Type.STRING },
            reason: { type: Type.STRING },
            suggestedActivities: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["destination", "reason", "suggestedActivities"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AIRecommendation;
    }
    return null;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};