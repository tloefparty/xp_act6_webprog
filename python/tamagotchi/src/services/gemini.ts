import { GoogleGenAI } from "@google/genai";

// Safely access Vite environment variables with fallback
const apiKey = (import.meta as { env?: { VITE_GEMINI_API_KEY?: string } }).env?.VITE_GEMINI_API_KEY || "";

const ai = new GoogleGenAI({ apiKey });

export async function generatePortfolioResponse(prompt: string): Promise<string> {
  if (!apiKey) {
    return "Error: VITE_GEMINI_API_KEY is missing. Please add it to your Cloudflare Pages environment variables.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error connecting to the AI assistant.";
  }
}