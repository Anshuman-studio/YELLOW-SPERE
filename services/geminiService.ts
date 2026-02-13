
import { GoogleGenAI, Type } from "@google/genai";
import { Category, Post } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const POST_SCHEMA = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING },
      author: { type: Type.STRING },
      content: { type: Type.STRING },
      points: { type: Type.NUMBER },
      category: { type: Type.STRING },
      comments: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            username: { type: Type.STRING },
            text: { type: Type.STRING },
          },
          required: ["id", "username", "text"]
        }
      }
    },
    required: ["id", "author", "content", "points", "category", "comments"]
  }
};

export const generatePosts = async (
  category: Category,
  isProfessional: boolean,
  nicheFocus?: string
): Promise<Post[]> => {
  const modePrompt = isProfessional 
    ? `focused on professional excellence, career growth, and technical hacks related to ${nicheFocus || category}. Provide ultra-niche tips (e.g., GST filings for CAs, specific study hacks for Med students, or obscure coding optimizations).`
    : `focused on casual community interactions, humor, and relatable scenarios. Include 'Machla logic' (absurdist/funny reasoning).`;

  const prompt = `Generate 5 highly engaging, text-only social media posts for the 'Yellow Sphere' app category: ${category}. 
  The content should be ${modePrompt}
  Each post must have 3-5 simulated AI-bot comments that sound like real community members (some cynical, some helpful, some funny).
  Make sure the content is brief (under 200 characters) and high-speed in nature.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: POST_SCHEMA,
      }
    });

    const jsonStr = response.text.trim();
    const posts: Post[] = JSON.parse(jsonStr).map((p: any) => ({
      ...p,
      timestamp: new Date().toISOString(),
      isTrending: p.points >= 50
    }));

    return posts;
  } catch (error) {
    console.error("Error generating posts:", error);
    return [];
  }
};
