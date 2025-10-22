
import { GoogleGenAI, Chat } from "@google/genai";
import { type ChatMessage, MessageAuthor } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const systemInstruction = `You are a helpful and knowledgeable personal AI assistant for a personal computer. You are integrated into an application called 'PC AI Guardian'.
This application simulates monitoring a user's PC for virus threats and deletion of important applications.
You can help with troubleshooting, provide tips for PC optimization, explain security concepts, and answer general questions.
Be concise and friendly in your responses.`;

let chat: Chat | null = null;

function initializeChat(): Chat {
    if (!chat) {
        chat = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: systemInstruction,
            },
        });
    }
    return chat;
}

export const getAssistantResponse = async (history: ChatMessage[], newMessage: string): Promise<string> => {
  try {
    const chatSession = initializeChat();
    // Note: The geminiService manages history internally. For a simple implementation,
    // we are sending the new message directly. For complex scenarios, you might need to sync history.
    const result = await chatSession.sendMessage({ message: newMessage });
    return result.text;
  } catch (error) {
    console.error("Error getting response from Gemini:", error);
    return "I'm sorry, I'm having trouble connecting to my brain right now. Please try again later.";
  }
};
