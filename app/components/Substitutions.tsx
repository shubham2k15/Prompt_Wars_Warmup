'use client';

import React from 'react';
import { Substitution } from '@/app/types';

interface SubstitutionsProps {
  substitutions: Substitution[];
}

export default function Substitutions({ substitutions }: SubstitutionsProps) {
  if (substitutions.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No substitutions available for this meal plan.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {substitutions.map((sub, index) => (
        <div key={index} className="border border-gray-200 rounded-lg p-4">
          <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
            <span className="text-2xl mr-2">🔄</span>
            {sub.original}
          </h4>
          
          <div className="space-y-3">
            {sub.alternatives.map((alt, altIndex) => (
              <div key={altIndex} className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-3 border-l-4 border-blue-400">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{alt.name}</p>
                    <p className="text-sm text-gray-600">{alt.reason}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-semibold ${alt.costDifference < 0 ? 'text-green-600' : alt.costDifference > 0 ? 'text-red-600' : 'text-gray-600'}`}>
                      {alt.costDifference > 0 ? '+' : ''} ${alt.costDifference.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
