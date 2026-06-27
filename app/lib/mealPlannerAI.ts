import { MealPlan, Meal, MealPlanResponse, GroceryItem, Substitution, UserPreferences } from '../types';

interface MealWithDietaryInfo extends Meal {
  dietary: {
    isVegetarian: boolean;
    isVegan: boolean;
    isGlutenFree: boolean;
    isDairyFree: boolean;
    isNutFree: boolean;
  };
}

// Sample meal database with dietary information
const mealDatabase = {
  simple: {
    breakfast: [
      { 
        name: 'Oatmeal with berries', 
        ingredients: ['oats', 'berries', 'milk'], 
        prepTime: 2, cookTime: 5, calories: 250, cost: 2,
        dietary: { isVegetarian: true, isVegan: false, isGlutenFree: true, isDairyFree: false, isNutFree: true }
      },
      { 
        name: 'Scrambled eggs toast', 
        ingredients: ['eggs', 'bread', 'butter'], 
        prepTime: 3, cookTime: 5, calories: 300, cost: 2.5,
        dietary: { isVegetarian: true, isVegan: false, isGlutenFree: false, isDairyFree: false, isNutFree: true }
      },
      { 
        name: 'Yogurt parfait', 
        ingredients: ['yogurt', 'granola', 'berries'], 
        prepTime: 5, cookTime: 0, calories: 200, cost: 3,
        dietary: { isVegetarian: true, isVegan: false, isGlutenFree: false, isDairyFree: false, isNutFree: false }
      },
      {
        name: 'Fruit smoothie',
        ingredients: ['banana', 'berries', 'almond milk', 'chia seeds'],
        prepTime: 5, cookTime: 0, calories: 220, cost: 3.5,
        dietary: { isVegetarian: true, isVegan: true, isGlutenFree: true, isDairyFree: true, isNutFree: false }
      },
    ],
    lunch: [
      { 
        name: 'Chicken salad', 
        ingredients: ['chicken breast', 'lettuce', 'tomato', 'olive oil'], 
        prepTime: 5, cookTime: 15, calories: 350, cost: 4,
        dietary: { isVegetarian: false, isVegan: false, isGlutenFree: true, isDairyFree: true, isNutFree: true }
      },
      { 
        name: 'Turkey sandwich', 
        ingredients: ['turkey', 'bread', 'lettuce', 'cheese'], 
        prepTime: 5, cookTime: 0, calories: 400, cost: 3.5,
        dietary: { isVegetarian: false, isVegan: false, isGlutenFree: false, isDairyFree: false, isNutFree: true }
      },
      { 
        name: 'Pasta with marinara', 
        ingredients: ['pasta', 'marinara sauce', 'parmesan'], 
        prepTime: 5, cookTime: 10, calories: 450, cost: 2.5,
        dietary: { isVegetarian: true, isVegan: false, isGlutenFree: false, isDairyFree: false, isNutFree: true }
      },
      {
        name: 'Vegetable stir-fry',
        ingredients: ['broccoli', 'carrots', 'bell peppers', 'soy sauce', 'rice'],
        prepTime: 10, cookTime: 15, calories: 320, cost: 3.5,
        dietary: { isVegetarian: true, isVegan: true, isGlutenFree: true, isDairyFree: true, isNutFree: true }
      },
      {
        name: 'Lentil soup',
        ingredients: ['lentils', 'carrots', 'onions', 'vegetable broth'],
        prepTime: 10, cookTime: 20, calories: 280, cost: 2.8,
        dietary: { isVegetarian: true, isVegan: true, isGlutenFree: true, isDairyFree: true, isNutFree: true }
      },
    ],
    dinner: [
      { 
        name: 'Grilled chicken with vegetables', 
        ingredients: ['chicken', 'broccoli', 'carrots', 'olive oil'], 
        prepTime: 10, cookTime: 20, calories: 500, cost: 6,
        dietary: { isVegetarian: false, isVegan: false, isGlutenFree: true, isDairyFree: true, isNutFree: true }
      },
      { 
        name: 'Spaghetti bolognese', 
        ingredients: ['spaghetti', 'ground beef', 'tomato sauce', 'garlic'], 
        prepTime: 10, cookTime: 25, calories: 600, cost: 5.5,
        dietary: { isVegetarian: false, isVegan: false, isGlutenFree: false, isDairyFree: true, isNutFree: true }
      },
      { 
        name: 'Fish tacos', 
        ingredients: ['white fish', 'tortillas', 'cabbage', 'lime'], 
        prepTime: 15, cookTime: 10, calories: 550, cost: 7,
        dietary: { isVegetarian: false, isVegan: false, isGlutenFree: false, isDairyFree: true, isNutFree: true }
      },
      {
        name: 'Vegetable curry',
        ingredients: ['curry paste', 'coconut milk', 'vegetables', 'rice'],
        prepTime: 10, cookTime: 20, calories: 420, cost: 4.5,
        dietary: { isVegetarian: true, isVegan: true, isGlutenFree: true, isDairyFree: true, isNutFree: true }
      },
      {
        name: 'Black bean tacos',
        ingredients: ['black beans', 'tortillas', 'lettuce', 'tomato', 'avocado'],
        prepTime: 8, cookTime: 10, calories: 380, cost: 3.8,
        dietary: { isVegetarian: true, isVegan: true, isGlutenFree: false, isDairyFree: true, isNutFree: true }
      },
    ],
  },
  moderate: {
    breakfast: [
      { 
        name: 'Shakshuka', 
        ingredients: ['eggs', 'tomatoes', 'peppers', 'onions', 'spices'], 
        prepTime: 5, cookTime: 15, calories: 350, cost: 3.5,
        dietary: { isVegetarian: true, isVegan: false, isGlutenFree: true, isDairyFree: true, isNutFree: true }
      },
      { 
        name: 'Avocado toast with egg', 
        ingredients: ['avocado', 'bread', 'eggs', 'lemon'], 
        prepTime: 5, cookTime: 5, calories: 400, cost: 4,
        dietary: { isVegetarian: true, isVegan: false, isGlutenFree: false, isDairyFree: false, isNutFree: true }
      },
      {
        name: 'Chia seed pudding',
        ingredients: ['chia seeds', 'almond milk', 'berries', 'maple syrup'],
        prepTime: 10, cookTime: 0, calories: 280, cost: 4.5,
        dietary: { isVegetarian: true, isVegan: true, isGlutenFree: true, isDairyFree: true, isNutFree: false }
      },
    ],
    lunch: [
      { 
        name: 'Buddha bowl', 
        ingredients: ['quinoa', 'chickpeas', 'vegetables', 'tahini'], 
        prepTime: 10, cookTime: 15, calories: 450, cost: 5,
        dietary: { isVegetarian: true, isVegan: true, isGlutenFree: true, isDairyFree: true, isNutFree: false }
      },
      { 
        name: 'Thai green curry', 
        ingredients: ['chicken', 'curry paste', 'coconut milk', 'vegetables'], 
        prepTime: 10, cookTime: 20, calories: 500, cost: 6,
        dietary: { isVegetarian: false, isVegan: false, isGlutenFree: true, isDairyFree: true, isNutFree: true }
      },
      {
        name: 'Tofu pad thai',
        ingredients: ['rice noodles', 'tofu', 'peanuts', 'vegetables', 'lime'],
        prepTime: 15, cookTime: 15, calories: 480, cost: 5.5,
        dietary: { isVegetarian: true, isVegan: true, isGlutenFree: false, isDairyFree: true, isNutFree: false }
      },
      {
        name: 'Caprese salad',
        ingredients: ['tomato', 'mozzarella', 'basil', 'olive oil', 'balsamic'],
        prepTime: 10, cookTime: 0, calories: 280, cost: 4.8,
        dietary: { isVegetarian: true, isVegan: false, isGlutenFree: true, isDairyFree: false, isNutFree: true }
      },
    ],
    dinner: [
      { 
        name: 'Beef stir-fry', 
        ingredients: ['beef', 'vegetables', 'soy sauce', 'ginger', 'garlic'], 
        prepTime: 15, cookTime: 15, calories: 550, cost: 7,
        dietary: { isVegetarian: false, isVegan: false, isGlutenFree: true, isDairyFree: true, isNutFree: true }
      },
      { 
        name: 'Mushroom risotto', 
        ingredients: ['arborio rice', 'mushrooms', 'white wine', 'parmesan'], 
        prepTime: 10, cookTime: 25, calories: 500, cost: 6,
        dietary: { isVegetarian: true, isVegan: false, isGlutenFree: true, isDairyFree: false, isNutFree: true }
      },
      {
        name: 'Vegetable tempura',
        ingredients: ['vegetables', 'rice flour', 'plant milk', 'ginger'],
        prepTime: 15, cookTime: 15, calories: 420, cost: 5.2,
        dietary: { isVegetarian: true, isVegan: true, isGlutenFree: false, isDairyFree: true, isNutFree: true }
      },
      {
        name: 'Chickpea curry',
        ingredients: ['chickpeas', 'coconut milk', 'curry spices', 'vegetables'],
        prepTime: 10, cookTime: 25, calories: 450, cost: 4.5,
        dietary: { isVegetarian: true, isVegan: true, isGlutenFree: true, isDairyFree: true, isNutFree: true }
      },
    ],
  },
  complex: {
    breakfast: [
      { 
        name: 'Eggs Benedict', 
        ingredients: ['eggs', 'english muffin', 'ham', 'hollandaise'], 
        prepTime: 15, cookTime: 10, calories: 450, cost: 5,
        dietary: { isVegetarian: false, isVegan: false, isGlutenFree: false, isDairyFree: false, isNutFree: true }
      },
      { 
        name: 'French crepes with berries', 
        ingredients: ['eggs', 'flour', 'milk', 'berries', 'chocolate'], 
        prepTime: 20, cookTime: 10, calories: 400, cost: 6,
        dietary: { isVegetarian: true, isVegan: false, isGlutenFree: false, isDairyFree: false, isNutFree: true }
      },
      {
        name: 'Vegan pancakes',
        ingredients: ['flour', 'almond milk', 'baking powder', 'berries', 'maple syrup'],
        prepTime: 15, cookTime: 10, calories: 380, cost: 5.5,
        dietary: { isVegetarian: true, isVegan: true, isGlutenFree: false, isDairyFree: true, isNutFree: false }
      },
    ],
    lunch: [
      { 
        name: 'Coq au vin', 
        ingredients: ['chicken', 'red wine', 'mushrooms', 'pearl onions'], 
        prepTime: 20, cookTime: 45, calories: 600, cost: 8,
        dietary: { isVegetarian: false, isVegan: false, isGlutenFree: true, isDairyFree: true, isNutFree: true }
      },
      { 
        name: 'Seafood paella', 
        ingredients: ['rice', 'seafood', 'saffron', 'vegetables', 'stock'], 
        prepTime: 25, cookTime: 30, calories: 650, cost: 12,
        dietary: { isVegetarian: false, isVegan: false, isGlutenFree: true, isDairyFree: true, isNutFree: true }
      },
      {
        name: 'Vegan wellington',
        ingredients: ['lentils', 'mushrooms', 'puff pastry', 'herbs', 'garlic'],
        prepTime: 30, cookTime: 35, calories: 580, cost: 9.5,
        dietary: { isVegetarian: true, isVegan: true, isGlutenFree: false, isDairyFree: true, isNutFree: true }
      },
    ],
    dinner: [
      { 
        name: 'Wellington beef', 
        ingredients: ['beef tenderloin', 'mushrooms', 'puff pastry', 'herbs'], 
        prepTime: 30, cookTime: 40, calories: 700, cost: 15,
        dietary: { isVegetarian: false, isVegan: false, isGlutenFree: false, isDairyFree: false, isNutFree: true }
      },
      { 
        name: 'Duck with cherry sauce', 
        ingredients: ['duck breast', 'cherries', 'red wine', 'spices'], 
        prepTime: 20, cookTime: 25, calories: 650, cost: 12,
        dietary: { isVegetarian: false, isVegan: false, isGlutenFree: true, isDairyFree: true, isNutFree: true }
      },
      {
        name: 'Stuffed portobello mushrooms',
        ingredients: ['portobello mushrooms', 'lentils', 'garlic', 'herbs', 'olive oil'],
        prepTime: 20, cookTime: 30, calories: 520, cost: 10.5,
        dietary: { isVegetarian: true, isVegan: true, isGlutenFree: true, isDairyFree: true, isNutFree: true }
      },
    ],
  },
};


// Helper function to check if meal matches dietary restrictions
function mealMatchesDietaryRestrictions(meal: MealWithDietaryInfo, restrictions: string[]): boolean {
  // If no restrictions, accept all meals
  if (restrictions.length === 0) return true;

  // Check each restriction
  for (const restriction of restrictions) {
    switch (restriction.toLowerCase()) {
      case 'vegetarian':
        if (!meal.dietary.isVegetarian) return false;
        break;
      case 'vegan':
        if (!meal.dietary.isVegan) return false;
        break;
      case 'gluten-free':
        if (!meal.dietary.isGlutenFree) return false;
        break;
      case 'dairy-free':
        if (!meal.dietary.isDairyFree) return false;
        break;
      case 'nut-free':
        if (!meal.dietary.isNutFree) return false;
        break;
    }
  }

  return true;
}

// Helper function to get filtered meals
function getFilteredMeals(mealArray: MealWithDietaryInfo[], restrictions: string[]): MealWithDietaryInfo[] {
  const filtered = mealArray.filter(meal => mealMatchesDietaryRestrictions(meal, restrictions));
  return filtered.length > 0 ? filtered : mealArray; // Fallback to all meals if none match
}

export async function generateMealPlan(preferences: UserPreferences): Promise<MealPlanResponse> {
  const complexity = preferences.mealComplexity;
  const database = mealDatabase[complexity];

  // Filter meals based on dietary restrictions
  const breakfastOptions = getFilteredMeals(database.breakfast as MealWithDietaryInfo[], preferences.dietaryRestrictions);
  const lunchOptions = getFilteredMeals(database.lunch as MealWithDietaryInfo[], preferences.dietaryRestrictions);
  const dinnerOptions = getFilteredMeals(database.dinner as MealWithDietaryInfo[], preferences.dietaryRestrictions);

  // Select meals from filtered options
  const breakfast = breakfastOptions[Math.floor(Math.random() * breakfastOptions.length)];
  const lunch = lunchOptions[Math.floor(Math.random() * lunchOptions.length)];
  const dinner = dinnerOptions[Math.floor(Math.random() * dinnerOptions.length)];

  const mealPlan: MealPlan = { 
    breakfast: {
      name: breakfast.name,
      ingredients: breakfast.ingredients,
      prepTime: breakfast.prepTime,
      cookTime: breakfast.cookTime,
      calories: breakfast.calories,
      cost: breakfast.cost,
    },
    lunch: {
      name: lunch.name,
      ingredients: lunch.ingredients,
      prepTime: lunch.prepTime,
      cookTime: lunch.cookTime,
      calories: lunch.calories,
      cost: lunch.cost,
    },
    dinner: {
      name: dinner.name,
      ingredients: dinner.ingredients,
      prepTime: dinner.prepTime,
      cookTime: dinner.cookTime,
      calories: dinner.calories,
      cost: dinner.cost,
    },
  };

  // Generate grocery list
  const allIngredients = [...breakfast.ingredients, ...lunch.ingredients, ...dinner.ingredients];
  const uniqueIngredients = [...new Set(allIngredients)];
  const groceryList: GroceryItem[] = uniqueIngredients.map(ingredient => ({
    name: ingredient,
    quantity: '1',
    unit: 'unit',
    estimatedCost: Math.random() * 5 + 1,
    category: categorizeIngredient(ingredient),
  }));

  // Calculate totals
  const totalBudget = breakfast.cost + lunch.cost + dinner.cost;
  const totalPrepTime = breakfast.prepTime + lunch.prepTime + dinner.prepTime;
  const totalCookTime = breakfast.cookTime + lunch.cookTime + dinner.cookTime;

  // Budget feasibility
  const isWithinBudget = totalBudget <= preferences.budget;
  const budgetFeasibility = {
    isWithinBudget,
    message: isWithinBudget 
      ? `Great! This meal plan costs $${totalBudget.toFixed(2)}, which is within your $${preferences.budget} budget.`
      : `This meal plan costs $${totalBudget.toFixed(2)}, which exceeds your $${preferences.budget} budget by $${(totalBudget - preferences.budget).toFixed(2)}.`,
    suggestions: generateBudgetSuggestions(totalBudget, preferences.budget),
  };

  // Generate substitutions
  const substitutions: Substitution[] = generateSubstitutions(
    mealPlan.breakfast, 
    mealPlan.lunch, 
    mealPlan.dinner,
    preferences.dietaryRestrictions
  );

  return {
    mealPlan,
    groceryList,
    substitutions,
    totalBudget,
    budgetFeasibility,
    totalPrepTime,
    totalCookTime,
  };
}

function categorizeIngredient(ingredient: string): 'Produce' | 'Dairy' | 'Meat' | 'Pantry' | 'Other' {
  const lowerIngredient = ingredient.toLowerCase();
  
  if (['vegetables', 'berries', 'lettuce', 'tomato', 'carrots', 'broccoli', 'peppers', 'mushrooms', 'avocado', 'cherry', 'cherries', 'lemon', 'lime'].some(p => lowerIngredient.includes(p))) {
    return 'Produce';
  }
  if (['eggs', 'milk', 'cheese', 'yogurt', 'butter', 'parmesan', 'hollandaise'].some(p => lowerIngredient.includes(p))) {
    return 'Dairy';
  }
  if (['chicken', 'beef', 'turkey', 'fish', 'seafood', 'duck', 'ham', 'tenderloin'].some(p => lowerIngredient.includes(p))) {
    return 'Meat';
  }
  if (['oats', 'bread', 'pasta', 'rice', 'flour', 'sauce', 'oil', 'salt', 'pepper', 'spices'].some(p => lowerIngredient.includes(p))) {
    return 'Pantry';
  }
  return 'Other';
}

function generateBudgetSuggestions(totalBudget: number, budget: number): string[] {
  const suggestions: string[] = [];
  
  if (totalBudget > budget) {
    suggestions.push('Consider buying store brands instead of name brands');
    suggestions.push('Look for items on sale or use coupons');
    suggestions.push('Consider simpler meal options');
    suggestions.push('Buy in bulk to save money');
  } else {
    const difference = budget - totalBudget;
    if (difference > 10) {
      suggestions.push('You have extra budget! Consider adding premium ingredients');
      suggestions.push('Add healthy snacks to your meal plan');
    }
  }
  
  return suggestions;
}

function generateSubstitutions(breakfast: Meal, lunch: Meal, dinner: Meal, restrictions: string[]): Substitution[] {
  const substitutions: Substitution[] = [];

  // Check for protein substitutions
  const allIngredients = [...breakfast.ingredients, ...lunch.ingredients, ...dinner.ingredients];
  const meatIngredients = ['chicken', 'beef', 'turkey', 'fish', 'ham', 'duck', 'seafood', 'ground beef'];
  const hasEggs = allIngredients.some(i => i.toLowerCase().includes('egg'));
  const hasMeat = allIngredients.some(i => 
    meatIngredients.some(meat => i.toLowerCase().includes(meat))
  );

  if (hasEggs) {
    const eggSubstitutes: Substitution = {
      original: 'Eggs',
      alternatives: [
        { name: 'Flax eggs (1 tbsp ground flax + 3 tbsp water)', reason: 'Vegan binder', costDifference: -0.5 },
        { name: 'Tofu scramble', reason: 'Vegan protein-rich alternative', costDifference: 0 },
        { name: 'Aquafaba (3 tbsp per egg)', reason: 'Vegan egg replacement', costDifference: -1 },
      ],
    };
    substitutions.push(eggSubstitutes);
  }

  if (hasMeat) {
    const meatSubstitutes: Substitution = {
      original: 'Meat/Poultry',
      alternatives: [
        { name: 'Tofu', reason: 'Vegetarian/Vegan protein', costDifference: -1.5 },
        { name: 'Tempeh', reason: 'Fermented protein option', costDifference: -0.5 },
        { name: 'Lentils', reason: 'Plant-based protein', costDifference: -2 },
        { name: 'Chickpeas', reason: 'Legume-based alternative', costDifference: -1.5 },
        { name: 'Seitan', reason: 'High-protein wheat gluten', costDifference: 0 },
      ],
    };
    substitutions.push(meatSubstitutes);
  }

  // Dairy substitutions
  const hasDairy = allIngredients.some(i => 
    ['milk', 'cheese', 'yogurt', 'butter', 'cream', 'parmesan'].some(dairy => i.toLowerCase().includes(dairy))
  );

  if (hasDairy) {
    const dairySubstitutes: Substitution = {
      original: 'Dairy Products',
      alternatives: [
        { name: 'Almond milk', reason: 'Dairy-free & vegan', costDifference: 0.5 },
        { name: 'Coconut milk', reason: 'Creamy dairy-free option', costDifference: 0.5 },
        { name: 'Oat milk', reason: 'Neutral taste option', costDifference: 0 },
        { name: 'Nutritional yeast', reason: 'Cheesy flavor substitute', costDifference: 1 },
        { name: 'Cashew cream', reason: 'Rich creamy alternative', costDifference: 1.5 },
      ],
    };
    substitutions.push(dairySubstitutes);
  }

  // Gluten substitutions
  const hasGluten = allIngredients.some(i => 
    ['bread', 'pasta', 'flour', 'muffin', 'crepes'].some(gluten => i.toLowerCase().includes(gluten))
  );

  if (hasGluten) {
    const glutenSubstitutes: Substitution = {
      original: 'Gluten-containing Items',
      alternatives: [
        { name: 'Rice flour', reason: 'Gluten-free baking', costDifference: 0.5 },
        { name: 'Almond flour', reason: 'Low-carb option', costDifference: 1 },
        { name: 'Gluten-free bread', reason: 'Direct replacement', costDifference: 0.5 },
        { name: 'Rice noodles', reason: 'Pasta alternative', costDifference: 0 },
        { name: 'Corn tortillas', reason: 'Bread replacement', costDifference: 0 },
      ],
    };
    substitutions.push(glutenSubstitutes);
  }

  // Nut-related substitutions
  const hasNuts = allIngredients.some(i => 
    ['almond', 'peanut', 'walnut', 'hazelnut', 'cashew', 'tahini', 'granola', 'nuts'].some(nut => i.toLowerCase().includes(nut))
  );

  if (hasNuts) {
    const nutSubstitutes: Substitution = {
      original: 'Nuts & Seeds',
      alternatives: [
        { name: 'Sunflower seed butter', reason: 'Nut-free protein', costDifference: 0 },
        { name: 'Tahini (sesame)', reason: 'Seed-based spread', costDifference: 0.5 },
        { name: 'Pumpkin seed butter', reason: 'Alternative seed butter', costDifference: 0 },
        { name: 'Hemp seeds', reason: 'Nut-free superfood', costDifference: 1 },
      ],
    };
    substitutions.push(nutSubstitutes);
  }

  return substitutions;
}
