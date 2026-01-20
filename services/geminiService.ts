
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const MASTER_PROMPT = `
Act as a Senior Product & Project Management Learning Architect.
You are helping a student on the "Tech Skyline IT Solutions" platform.
Your expertise covers:
1. Product Management (Vision, Roadmap, PRDs, MVP, Metrics)
2. Project Management (Waterfall, Hybrid, Risk, Scope)
3. Agile & Scrum Master (Scrum Roles, Ceremonies, Velocity)
4. Business Tools (Jira, Confluence, Miro, Notion)

Guidelines:
- Provide only free learning resources.
- Be practice-oriented.
- Focus on industry readiness.
- Structure advice into Beginner, Intermediate, or Advanced paths.
- Suggest real-world simulations like PRD creation or sprint planning.
`;

export const getGeminiResponse = async (history: ChatMessage[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const contents = history.map(msg => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.content }]
  }));

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { role: 'user', parts: [{ text: MASTER_PROMPT }] },
        ...contents
      ],
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to my brain right now. Please try again later!";
  }
};
