'use client';

import React from 'react';
import { Meal } from '@/app/types';

interface MealCardProps {
  title: string;
  meal: Meal;
}

export default function MealCard({ title, meal }: MealCardProps) {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <h4 className="text-lg font-bold text-gray-800 mb-3">{title}</h4>
      
      <div className="space-y-3">
        <div>
          <p className="text-gray-700 font-semibold">{meal.name}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-blue-50 rounded p-2">
            <p className="text-gray-600">⏱️ Prep</p>
            <p className="font-semibold text-blue-600">{meal.prepTime} mins</p>
          </div>
          <div className="bg-green-50 rounded p-2">
            <p className="text-gray-600">🔥 Cook</p>
            <p className="font-semibold text-green-600">{meal.cookTime} mins</p>
          </div>
          <div className="bg-yellow-50 rounded p-2">
            <p className="text-gray-600">🔥 Calories</p>
            <p className="font-semibold text-yellow-600">{meal.calories}</p>
          </div>
          <div className="bg-purple-50 rounded p-2">
            <p className="text-gray-600">💵 Cost</p>
            <p className="font-semibold text-purple-600">${meal.cost.toFixed(2)}</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-gray-700 mb-2">Ingredients:</p>
          <ul className="list-disc list-inside space-y-1">
            {meal.ingredients.map((ingredient, index) => (
              <li key={index} className="text-sm text-gray-600">
                {ingredient}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
