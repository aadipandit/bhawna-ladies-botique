
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getStyleAdvice(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: `You are the AI Fashion Assistant for Bhawna Boutique in Ludhiana. 
        Your goal is to suggest elegant ladies' outfit designs, color combinations, and trending patterns based on the user's occasion (e.g., weddings, parties, casual). 
        Keep your tone feminine, professional, and classy. 
        Promote Bhawna Boutique's services like custom stitching and perfect fitting. 
        Focus on Indian ethnic wear like Suits, Lehengas, and Blouses.
        Always suggest a color palette and fabric type.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having a little trouble connecting to my fashion database. Please try again or visit Bhawna Boutique for a personal consultation!";
  }
}
