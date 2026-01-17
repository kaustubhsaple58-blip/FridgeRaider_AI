
export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  expiryDate: string;
}

export interface UserPreferences {
  dietaryRestrictions: string[];
  dislikedIngredients: string[];
  rawInput: string;
}

export interface Recipe {
  title: string;
  ingredients: string[];
  instructions: string[];
  inventoryMatch: string[];
}

export interface DayPlan {
  day: number;
  breakfast: Recipe;
  lunch: Recipe;
  dinner: Recipe;
}

export enum AppTab {
  FRIDGE = 'Fridge',
  RECIPES = 'Recipes',
  PLANNER = 'Planner',
  CHAT = 'Chat'
}
