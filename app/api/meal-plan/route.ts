import { NextRequest, NextResponse } from 'next/server';
import { generateMealPlan } from '@/app/lib/mealPlannerAI';
import { UserPreferences } from '@/app/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const preferences: UserPreferences = body;

    // Validate preferences
    if (!preferences.budget || preferences.budget < 0) {
      return NextResponse.json(
        { error: 'Invalid budget provided' },
        { status: 400 }
      );
    }

    if (!preferences.mealComplexity || !['simple', 'moderate', 'complex'].includes(preferences.mealComplexity)) {
      return NextResponse.json(
        { error: 'Invalid meal complexity provided' },
        { status: 400 }
      );
    }

    // Generate meal plan
    const result = await generateMealPlan(preferences);

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error generating meal plan:', error);
    return NextResponse.json(
      { error: 'Failed to generate meal plan' },
      { status: 500 }
    );
  }
}
