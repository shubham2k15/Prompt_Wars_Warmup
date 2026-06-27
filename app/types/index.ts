export interface MealPlan {
  breakfast: Meal;
  lunch: Meal;
  dinner: Meal;
}

export interface Meal {
  name: string;
  ingredients: string[];
  prepTime: number;
  cookTime: number;
  calories: number;
  cost: number;
}

export interface GroceryItem {
  name: string;
  quantity: string;
  unit: string;
  estimatedCost: number;
  category: 'Produce' | 'Dairy' | 'Meat' | 'Pantry' | 'Other';
}

export interface Substitution {
  original: string;
  alternatives: {
    name: string;
    reason: string;
    costDifference: number;
  }[];
}

export interface MealPlanResponse {
  mealPlan: MealPlan;
  groceryList: GroceryItem[];
  substitutions: Substitution[];
  totalBudget: number;
  budgetFeasibility: {
    isWithinBudget: boolean;
    message: string;
    suggestions: string[];
  };
  totalPrepTime: number;
  totalCookTime: number;
}

export interface UserPreferences {
  budget: number;
  dietaryRestrictions: string[];
  cuisinePreferences: string[];
  mealComplexity: 'simple' | 'moderate' | 'complex';
  timeAvailable: number;
  servings: number;
}
