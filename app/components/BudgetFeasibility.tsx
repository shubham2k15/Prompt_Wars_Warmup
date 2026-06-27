'use client';

import React from 'react';

interface BudgetFeasibilityProps {
  totalBudget: number;
  feasibility: {
    isWithinBudget: boolean;
    message: string;
    suggestions: string[];
  };
}

export default function BudgetFeasibility({ totalBudget, feasibility }: BudgetFeasibilityProps) {
  return (
    <div className="space-y-6">
      {/* Budget Summary */}
      <div className={`rounded-lg p-6 ${feasibility.isWithinBudget ? 'bg-green-50 border-l-4 border-green-600' : 'bg-red-50 border-l-4 border-red-600'}`}>
        <h3 className="text-lg font-bold mb-2 flex items-center">
          <span className="text-3xl mr-2">{feasibility.isWithinBudget ? '✅' : '⚠️'}</span>
          Budget Status
        </h3>
        <p className={`text-lg font-semibold mb-2 ${feasibility.isWithinBudget ? 'text-green-600' : 'text-red-600'}`}>
          Total Cost: ${totalBudget.toFixed(2)}
        </p>
        <p className="text-gray-700">{feasibility.message}</p>
      </div>

      {/* Budget Breakdown */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">💡 Budget Tips</h3>
        <div className="space-y-3">
          {feasibility.suggestions.map((suggestion, index) => (
            <div key={index} className="flex items-start">
              <span className="text-yellow-500 font-bold mr-3">💰</span>
              <p className="text-gray-700">{suggestion}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Cost Details */}
      <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
        <h3 className="text-lg font-bold text-gray-800 mb-4">📊 Cost Analysis</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-blue-200">
            <span className="text-gray-600">Meal Plan Total</span>
            <span className="font-bold text-gray-800">${totalBudget.toFixed(2)}</span>
          </div>
          <div className="pt-2">
            <p className="text-sm text-gray-600">
              This represents the estimated daily cost for breakfast, lunch, and dinner.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
