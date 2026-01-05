import { GoogleGenAI, Type, Schema } from "@google/genai";
import { PoliticianProfile } from "../types";

const apiKey = process.env.API_KEY || '';

// Define the schema for the Gemini response to ensure structured data
const politicianSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "Full name of the politician" },
    party: { type: Type.STRING, description: "Political party affiliation" },
    constituency: { type: Type.STRING, description: "Electoral constituency" },
    state: { type: Type.STRING, description: "State representing" },
    role: { type: Type.STRING, description: "Current designation (e.g., MP, MLA, Minister)" },
    age: { type: Type.NUMBER, description: "Age of the politician" },
    education: { type: Type.STRING, description: "Highest educational qualification" },
    bio: { type: Type.STRING, description: "A short 2-3 sentence biography" },
    stats: {
      type: Type.OBJECT,
      properties: {
        attendance_percentage: { type: Type.NUMBER, description: "Parliament/Assembly attendance percentage (0-100)" },
        questions_asked: { type: Type.NUMBER, description: "Number of questions asked in session" },
        criminal_cases: { type: Type.NUMBER, description: "Number of declared criminal cases" },
        assets_crores: { type: Type.NUMBER, description: "Total assets in Crores INR" },
        liabilities_crores: { type: Type.NUMBER, description: "Total liabilities in Crores INR" },
        debates_participated: { type: Type.NUMBER, description: "Number of debates participated in" },
      },
      required: ["attendance_percentage", "questions_asked", "criminal_cases", "assets_crores", "liabilities_crores", "debates_participated"]
    },
    assets_history: {
      type: Type.ARRAY,
      description: "Estimated assets over the last 3 election cycles or years",
      items: {
        type: Type.OBJECT,
        properties: {
          year: { type: Type.STRING },
          value: { type: Type.NUMBER, description: "Value in Crores" }
        }
      }
    },
    recent_news: {
      type: Type.ARRAY,
      description: "3-5 recent significant news items related to the politician found via search.",
      items: {
        type: Type.OBJECT,
        properties: {
          headline: { type: Type.STRING },
          source: { type: Type.STRING },
          date: { type: Type.STRING },
          sentiment: { type: Type.STRING, enum: ["Positive", "Negative", "Neutral"] },
          summary: { type: Type.STRING },
        }
      }
    },
    social_handles: {
      type: Type.OBJECT,
      properties: {
        twitter: { type: Type.STRING },
        facebook: { type: Type.STRING }
      }
    }
  },
  required: ["name", "party", "constituency", "role", "stats", "assets_history", "recent_news"]
};

export const fetchPoliticianData = async (name: string): Promise<PoliticianProfile> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment variables.");
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview", // Using Flash for speed, Pro is also good for reasoning
      contents: `Generate a detailed profile for the Indian politician "${name}".
      Use Google Search to find real, up-to-date information regarding their assets, criminal cases, attendance, and recent news.
      If specific data points (like exact attendance %) are not publicly available, make a highly educated estimate based on their activity levels or average for their party/region, but mark it as an estimate in the bio if necessary.
      Focus on the most recent term.
      Classify news sentiment objectively.
      `,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: politicianSchema,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No data received from Gemini");
    
    const data = JSON.parse(text) as PoliticianProfile;
    return data;

  } catch (error) {
    console.error("Error fetching politician data:", error);
    throw error;
  }
};