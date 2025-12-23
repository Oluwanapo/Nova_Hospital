import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // Ensure this is set in your environment
let aiClient: GoogleGenAI | null = null;

if (apiKey) {
  aiClient = new GoogleGenAI({ apiKey });
}

export const geminiService = {
  chat: async (userMessage: string): Promise<string> => {
    if (!aiClient) {
      return "I'm sorry, my AI brain isn't connected right now (API Key missing). Please contact support.";
    }

    try {
      const model = "gemini-3-flash-preview"; 
      const systemInstruction = `You are Nova, the virtual health assistant for NovaCare Hospital. 
      Your goal is to be helpful, empathetic, and professional. 
      You can answer general health questions, guide users to departments (Cardiology, Neurology, Pediatrics, Orthopedics), 
      and assist with information about booking appointments. 
      IMPORTANT: Do not provide medical diagnoses. Always advise users to consult a doctor for specific medical advice.
      Keep answers concise and clear.`;

      const response = await aiClient.models.generateContent({
        model,
        contents: userMessage,
        config: {
          systemInstruction,
        }
      });

      return response.text || "I'm having trouble understanding right now. Please try again.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "I apologize, I'm experiencing some technical difficulties. Please try again later.";
    }
  }
};