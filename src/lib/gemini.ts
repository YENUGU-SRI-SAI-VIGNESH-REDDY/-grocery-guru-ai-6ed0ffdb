import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateGroceryList(budget: number, dietType: string, familySize: number) {
  const prompt = `Generate a weekly grocery list for a ${familySize}-person family with a budget of ₹${budget}. 
  Dietary preference: ${dietType}.
  
  The output must be a JSON array of items, where each item has:
  - name: string
  - quantity: string (e.g., "1kg", "500ml", "1 packet")
  - category: string
  - estimatedPrice: number (INR)
  - priority: "essential" | "optional"
  
  Focus on high-nutrition, budget-friendly items common in Indian/Global markets (depending on context).`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            quantity: { type: Type.STRING },
            category: { type: Type.STRING },
            estimatedPrice: { type: Type.NUMBER },
            priority: { type: Type.STRING, enum: ["essential", "optional"] }
          },
          required: ["name", "quantity", "category", "estimatedPrice", "priority"]
        }
      }
    }
  });

  return JSON.parse(response.text || "[]");
}

export async function getMealSuggestions(items: string[]) {
  const prompt = `Based on these grocery items: ${items.join(", ")}, suggest 5 healthy and budget-friendly meals.
  Output JSON array of objects: { "meal": string, "description": string, "prepTime": string }.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            meal: { type: Type.STRING },
            description: { type: Type.STRING },
            prepTime: { type: Type.STRING }
          },
          required: ["meal", "description", "prepTime"]
        }
      }
    }
  });

  return JSON.parse(response.text || "[]");
}
