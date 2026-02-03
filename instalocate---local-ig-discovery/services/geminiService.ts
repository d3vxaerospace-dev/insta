
import { GoogleGenAI, Type } from "@google/genai";
import { SearchResult, InstagramUser } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async discoverLocalUsers(locality: string): Promise<SearchResult> {
    // Making the prompt significantly more aggressive to find "regular" accounts, students, and residents
    const prompt = `Perform an EXHAUSTIVE and DEEP search for Instagram handles/usernames of ANY individuals associated with "${locality}, Bhubaneswar, Odisha". 
    
    CRITICAL INSTRUCTIONS:
    1. Do NOT limit results to influencers or businesses.
    2. Include personal handles of local residents, students (e.g., from nearby colleges like KIIT, ITER, RD Women's), and frequent visitors.
    3. Look for handles mentioned in local community forums, geotagged post descriptions, neighborhood event lists, and local school/college directories.
    4. Find as many unique usernames as possible that are linked to this specific neighborhood.
    5. For each user, provide: handle, full name (if available), a brief note on their local connection (e.g., "Student at KIIT", "Resident of Patia", "Active in Saheed Nagar fitness community"), and whether the account appears to be a personal or public profile.

    Format the output as a clean JSON list of users.`;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              users: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    handle: { type: Type.STRING },
                    name: { type: Type.STRING },
                    bio: { type: Type.STRING },
                    isPublic: { type: Type.BOOLEAN },
                    category: { type: Type.STRING },
                    relevance: { type: Type.NUMBER }
                  },
                  required: ['handle', 'name']
                }
              }
            }
          }
        },
      });

      const text = response.text || "{}";
      let parsed;
      try {
        parsed = JSON.parse(text);
      } catch (e) {
        console.error("Failed to parse Gemini response as JSON:", text);
        return { users: [], sources: [] };
      }

      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map((chunk: any) => ({
        title: chunk.web?.title || 'Source',
        uri: chunk.web?.uri || '#'
      })) || [];

      return {
        users: parsed.users || [],
        sources: sources
      };
    } catch (error) {
      console.error("Gemini discovery error:", error);
      throw error;
    }
  }
}
