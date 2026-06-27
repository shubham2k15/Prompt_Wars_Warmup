'use client';

import React, { useState } from 'react';
import { UserPreferences } from '@/app/types';
import MealPlanForm from './components/MealPlanForm';
import MealPlanResult from './components/MealPlanResult';
import { MealPlanResponse } from '@/app/types';

export default function Home() {
  const [mealPlan, setMealPlan] = useState<MealPlanResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateMealPlan = async (preferences: UserPreferences) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/meal-plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(preferences),
      });

      if (!response.ok) {
        throw new Error('Failed to generate meal plan');
      }

      const data: MealPlanResponse = await response.json();
      setMealPlan(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold">🍳 Cooking To-Do List AI</h1>
          <p className="text-orange-100 mt-2">Plan your meals, budget wisely, and cook deliciously</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <MealPlanForm onSubmit={handleGenerateMealPlan} loading={loading} />
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">
                Error: {error}
              </div>
            )}

            {loading && (
              <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded-lg">
                <p className="flex items-center">
                  <span className="animate-spin mr-2">⏳</span>
                  Generating your personalized meal plan...
                </p>
              </div>
            )}

            {mealPlan && !loading && <MealPlanResult mealPlan={mealPlan} />}

            {!mealPlan && !loading && !error && (
              <div className="bg-gray-100 rounded-lg p-8 text-center text-gray-600">
                <p className="text-lg">Fill out the form and click "Generate Meal Plan" to get started!</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 text-center py-6 mt-12">
        <p>Made with ❤️ by AI Cooking Assistant</p>
      </footer>
    </div>
  );
}
