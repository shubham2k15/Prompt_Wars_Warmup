'use client';

import React, { useState } from 'react';
import { UserPreferences } from '@/app/types';

interface MealPlanFormProps {
  onSubmit: (preferences: UserPreferences) => void;
  loading: boolean;
}

export default function MealPlanForm({ onSubmit, loading }: MealPlanFormProps) {
  const [preferences, setPreferences] = useState<UserPreferences>({
    budget: 30,
    dietaryRestrictions: [],
    cuisinePreferences: [],
    mealComplexity: 'moderate',
    timeAvailable: 60,
    servings: 2,
  });

  const [selectedRestrictions, setSelectedRestrictions] = useState<string[]>([]);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);

  const restrictions = ['Vegetarian', 'Vegan', 'Gluten-free', 'Dairy-free', 'Nut-free'];
  const cuisines = ['Italian', 'Asian', 'Mexican', 'Indian', 'Mediterranean'];

  const handleRestrictionChange = (restriction: string) => {
    const updated = selectedRestrictions.includes(restriction)
      ? selectedRestrictions.filter(r => r !== restriction)
      : [...selectedRestrictions, restriction];
    setSelectedRestrictions(updated);
    setPreferences(prev => ({ ...prev, dietaryRestrictions: updated }));
  };

  const handleCuisineChange = (cuisine: string) => {
    const updated = selectedCuisines.includes(cuisine)
      ? selectedCuisines.filter(c => c !== cuisine)
      : [...selectedCuisines, cuisine];
    setSelectedCuisines(updated);
    setPreferences(prev => ({ ...prev, cuisinePreferences: updated }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setPreferences(prev => ({
      ...prev,
      [name]: type === 'number' ? parseInt(value) : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(preferences);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Preferences</h2>

      {/* Budget */}
      <div className="mb-6">
        <label htmlFor="budget" className="block text-sm font-semibold text-gray-700 mb-2">
          Daily Budget: ${preferences.budget}
        </label>
        <input
          type="range"
          id="budget"
          name="budget"
          min="10"
          max="100"
          step="5"
          value={preferences.budget}
          onChange={handleInputChange}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>$10</span>
          <span>$100</span>
        </div>
      </div>

      {/* Servings */}
      <div className="mb-6">
        <label htmlFor="servings" className="block text-sm font-semibold text-gray-700 mb-2">
          Number of Servings
        </label>
        <input
          type="number"
          id="servings"
          name="servings"
          min="1"
          max="10"
          value={preferences.servings}
          onChange={handleInputChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>

      {/* Time Available */}
      <div className="mb-6">
        <label htmlFor="timeAvailable" className="block text-sm font-semibold text-gray-700 mb-2">
          Time Available (minutes): {preferences.timeAvailable}
        </label>
        <input
          type="range"
          id="timeAvailable"
          name="timeAvailable"
          min="15"
          max="180"
          step="15"
          value={preferences.timeAvailable}
          onChange={handleInputChange}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
      </div>

      {/* Meal Complexity */}
      <div className="mb-6">
        <label htmlFor="mealComplexity" className="block text-sm font-semibold text-gray-700 mb-2">
          Meal Complexity
        </label>
        <select
          id="mealComplexity"
          name="mealComplexity"
          value={preferences.mealComplexity}
          onChange={handleInputChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        >
          <option value="simple">Simple (15-20 mins)</option>
          <option value="moderate">Moderate (30-45 mins)</option>
          <option value="complex">Complex (60+ mins)</option>
        </select>
      </div>

      {/* Dietary Restrictions */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-3">Dietary Restrictions</label>
        <div className="space-y-2">
          {restrictions.map(restriction => (
            <label key={restriction} className="flex items-center">
              <input
                type="checkbox"
                checked={selectedRestrictions.includes(restriction)}
                onChange={() => handleRestrictionChange(restriction)}
                className="w-4 h-4 text-orange-600 bg-gray-100 border-gray-300 rounded focus:ring-2 focus:ring-orange-500"
              />
              <span className="ml-2 text-sm text-gray-700">{restriction}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Cuisine Preferences */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-3">Cuisine Preferences</label>
        <div className="space-y-2">
          {cuisines.map(cuisine => (
            <label key={cuisine} className="flex items-center">
              <input
                type="checkbox"
                checked={selectedCuisines.includes(cuisine)}
                onChange={() => handleCuisineChange(cuisine)}
                className="w-4 h-4 text-orange-600 bg-gray-100 border-gray-300 rounded focus:ring-2 focus:ring-orange-500"
              />
              <span className="ml-2 text-sm text-gray-700">{cuisine}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold py-3 rounded-lg hover:from-orange-700 hover:to-red-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Generating...' : '✨ Generate Meal Plan'}
      </button>
    </form>
  );
}
