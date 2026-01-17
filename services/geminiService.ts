
import { GoogleGenAI, Type } from "@google/genai";
import { InventoryItem, UserPreferences, Recipe, DayPlan } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const extractPreferences = async (text: string): Promise<UserPreferences> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Extract dietary restrictions and disliked ingredients from this text: "${text}"`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          dietaryRestrictions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of diets (e.g., Vegan, Keto, Gluten-Free)"
          },
          dislikedIngredients: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of specific foods the user hates or is allergic to"
          }
        },
        required: ["dietaryRestrictions", "dislikedIngredients"]
      }
    }
  });

  const data = JSON.parse(response.text);
  return {
    ...data,
    rawInput: text
  };
};

export const generateRecipes = async (
  inventory: InventoryItem[], 
  preferences: UserPreferences
): Promise<Recipe[]> => {
  const ai = getAI();
  const inventoryList = inventory.map(i => i.name).join(", ");
  const diets = preferences.dietaryRestrictions.join(", ");
  const dislikes = preferences.dislikedIngredients.join(", ");

  const prompt = `Based ONLY on these ingredients: [${inventoryList}], suggest 3 recipes. 
  STRICTLY observe these preferences: Diets: [${diets}], Dislikes/Allergies: [${dislikes}]. 
  If an ingredient in inventory violates these, DO NOT use it.`;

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
            title: { type: Type.STRING },
            ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
            instructions: { type: Type.ARRAY, items: { type: Type.STRING } },
            inventoryMatch: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["title", "ingredients", "instructions", "inventoryMatch"]
        }
      }
    }
  });

  return JSON.parse(response.text);
};

export const generateMealPlan = async (
  inventory: InventoryItem[], 
  preferences: UserPreferences
): Promise<DayPlan[]> => {
  const ai = getAI();
  const inventoryList = inventory.map(i => i.name).join(", ");
  const diets = preferences.dietaryRestrictions.join(", ");
  const dislikes = preferences.dislikedIngredients.join(", ");

  const prompt = `Generate a 3-Day Meal Plan (Breakfast, Lunch, Dinner) using current inventory: [${inventoryList}]. 
  Dietary Constraints: [${diets}]. Avoid: [${dislikes}]. 
  Each meal MUST have 4-5 detailed cooking steps. Focus on ingredients currently available.`;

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
            day: { type: Type.NUMBER },
            breakfast: { 
              type: Type.OBJECT, 
              properties: {
                title: { type: Type.STRING },
                ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
                instructions: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            },
            lunch: { 
              type: Type.OBJECT, 
              properties: {
                title: { type: Type.STRING },
                ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
                instructions: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            },
            dinner: { 
              type: Type.OBJECT, 
              properties: {
                title: { type: Type.STRING },
                ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
                instructions: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            }
          },
          required: ["day", "breakfast", "lunch", "dinner"]
        }
      }
    }
  });

  return JSON.parse(response.text);
};

export const chatWithAI = async (message: string, history: any[]) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: message,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });
  
  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
  };
};
