'use client';

import React, { useState } from 'react';
import { MealPlanResponse } from '@/app/types';
import MealCard from './MealCard';
import GroceryList from './GroceryList';
import Substitutions from './Substitutions';
import BudgetFeasibility from './BudgetFeasibility';

interface MealPlanResultProps {
  mealPlan: MealPlanResponse;
}

export default function MealPlanResult({ mealPlan }: MealPlanResultProps) {
  const [activeTab, setActiveTab] = useState<'meals' | 'grocery' | 'substitutions' | 'budget'>('meals');

  const tabs = [
    { id: 'meals', label: '🍽️ Meals', icon: '🍽️' },
    { id: 'grocery', label: '🛒 Grocery List', icon: '🛒' },
    { id: 'substitutions', label: '🔄 Substitutions', icon: '🔄' },
    { id: 'budget', label: '💰 Budget', icon: '💰' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Tab Navigation */}
      <div className="flex flex-wrap border-b border-gray-200">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 px-4 py-3 font-semibold text-sm transition-all ${
              activeTab === tab.id
                ? 'border-b-2 border-orange-600 text-orange-600 bg-orange-50'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-6">
        {activeTab === 'meals' && (
          <div>
            <div className="mb-4">
              <h3 className="text-sm font-semibold text-gray-600">
                Total Prep Time: {mealPlan.totalPrepTime} mins | Total Cook Time: {mealPlan.totalCookTime} mins
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <MealCard title="Breakfast ☀️" meal={mealPlan.mealPlan.breakfast} />
              <MealCard title="Lunch 🌤️" meal={mealPlan.mealPlan.lunch} />
              <MealCard title="Dinner 🌙" meal={mealPlan.mealPlan.dinner} />
            </div>
          </div>
        )}

        {activeTab === 'grocery' && (
          <GroceryList items={mealPlan.groceryList} />
        )}

        {activeTab === 'substitutions' && (
          <Substitutions substitutions={mealPlan.substitutions} />
        )}

        {activeTab === 'budget' && (
          <BudgetFeasibility
            totalBudget={mealPlan.totalBudget}
            feasibility={mealPlan.budgetFeasibility}
          />
        )}
      </div>
    </div>
  );
}
