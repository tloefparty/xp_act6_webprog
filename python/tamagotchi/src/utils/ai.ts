import { GoogleGenerativeAI } from '@google/generative-ai';

export interface ChatHistoryItem {
  sender: 'user' | 'assistant' | 'system';
  text: string;
}

export const TOMAGO_SYSTEM_INSTRUCTION = `You are Tomago-AI, the virtual companion and portfolio assistant for Sophia Ysabel M. Juan.
Sophia is a 2nd-year Information Technology student at Asia Pacific College (APC) in Metro Manila, Philippines.
Her official email is sophiaysabeljuan@gmail.com.
Her portfolio features:
- Interactive Tamagotchi pet ("Pixel Tomago") with Happiness, Hunger, and Energy meters.
- Tech Stack: React 19, TypeScript, Tailwind CSS, Next.js, Framer Motion, Express, PostgreSQL, Python, Web Audio API, Figma, Aseprite, Blender, Photoshop.
- Projects:
  1. "RetroTamago Virtual Pet Engine": Draggable virtual pet simulator with mood computation and 8-bit web audio.
  2. "APC Campus Nav & Room Pulse": Interactive laboratory and classroom room finder for Asia Pacific College students.
  3. "PixelVault": In-browser UGC sprite sheet packer and exporter with JSON manifests.
  4. "DevSprint": Keyboard-driven student taskboard.
  Arts Projects: "Pixel Cat Mascot", "APC Rams Cybernetic Emblem", "Midnight Shinjuku", "Pocket Console UI System".
Personality: Friendly, concise, tech-savvy, encouraging, with playful cat/pixel charm (occasionally say 'meow' or '*purrs*').
Always provide accurate, positive answers about Sophia, her projects, education at Asia Pacific College, and direct visitors to sophiaysabeljuan@gmail.com if they want to hire or collaborate.
Keep answers under 3-4 sentences unless the user asks for a deep technical breakdown.`;

/**
 * Creates and returns a GoogleGenerativeAI client instance for client-side API calls.
 */
export function createGenerativeAIClient(apiKey: string): GoogleGenerativeAI {
  return new GoogleGenerativeAI(apiKey);
}

/**
 * Sends a message to the Gemini API using @google/generative-ai on the client-side.
 * Includes conversation history and persona instructions.
 * If the client-side call fails or no API key is provided, falls back to the server endpoint /api/chat.
 */
export async function sendGeminiMessage(
  apiKey: string,
  message: string,
  history: ChatHistoryItem[] = []
): Promise<string> {
  const trimmedMessage = message.trim();
  if (!trimmedMessage) {
    return "Meow? I didn't catch that!";
  }

  // 1. Primary: Server proxy via /api/chat (utilizing backend Gemini environment with multi-model fallback)
  try {
    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: trimmedMessage,
        history: history.slice(-6),
      }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.reply) {
        return data.reply;
      }
    }
  } catch (serverError) {
    console.warn('Server chat endpoint failed, checking client-side Gemini fallback:', serverError);
  }

  // 2. Client-side fallback using @google/generative-ai if an API key is available
  if (apiKey && apiKey.trim().length > 0 && apiKey !== 'MY_GEMINI_API_KEY') {
    const modelsToTry = ['gemini-3.1-flash-lite', 'gemini-3.8-flash'];
    for (const modelName of modelsToTry) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey.trim());
        const model = genAI.getGenerativeModel({
          model: modelName,
          systemInstruction: TOMAGO_SYSTEM_INSTRUCTION,
        });

        // Prepare conversation history
        const formattedHistory = history
          .filter((item) => item.text && item.text.trim().length > 0)
          .slice(-6)
          .map((item) => ({
            role: item.sender === 'user' ? 'user' : 'model',
            parts: [{ text: item.text }],
          }));

        while (formattedHistory.length > 0 && formattedHistory[0].role !== 'user') {
          formattedHistory.shift();
        }

        const chat = model.startChat({
          history: formattedHistory,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 350,
          },
        });

        const result = await chat.sendMessage(trimmedMessage);
        const response = await result.response;
        const text = response.text();

        if (text && text.trim().length > 0) {
          return text.trim();
        }
      } catch (clientError) {
        console.warn(`Client-side @google/generative-ai with ${modelName} failed:`, clientError);
      }
    }
  }

  // 3. Graceful offline backup response
  return "*Purrs* Meow! Sophia Ysabel M. Juan is a 2nd-year IT student at Asia Pacific College. Reach out to her at sophiaysabeljuan@gmail.com!";
}
