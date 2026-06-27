'use client';

import React, { useState } from 'react';
import { GroceryItem } from '@/app/types';

interface GroceryListProps {
  items: GroceryItem[];
}

export default function GroceryList({ items }: GroceryListProps) {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  const toggleItem = (itemName: string) => {
    const updated = new Set(checkedItems);
    if (updated.has(itemName)) {
      updated.delete(itemName);
    } else {
      updated.add(itemName);
    }
    setCheckedItems(updated);
  };

  const categoryOrder = ['Produce', 'Dairy', 'Meat', 'Pantry', 'Other'];
  const groupedItems: { [key: string]: GroceryItem[] } = {};

  items.forEach(item => {
    if (!groupedItems[item.category]) {
      groupedItems[item.category] = [];
    }
    groupedItems[item.category].push(item);
  });

  const totalCost = items.reduce((sum, item) => sum + item.estimatedCost, 0);

  const getCategoryEmoji = (category: string) => {
    switch (category) {
      case 'Produce':
        return '🥬';
      case 'Dairy':
        return '🥛';
      case 'Meat':
        return '🥩';
      case 'Pantry':
        return '🥫';
      default:
        return '📦';
    }
  };

  return (
    <div>
      <div className="mb-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-gray-600">Estimated Total Cost</p>
        <p className="text-3xl font-bold text-blue-600">${totalCost.toFixed(2)}</p>
      </div>

      <div className="space-y-4">
        {categoryOrder.map(category => (
          groupedItems[category] && (
            <div key={category}>
              <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                <span className="text-2xl mr-2">{getCategoryEmoji(category)}</span>
                {category}
              </h3>
              <div className="space-y-2 pl-4">
                {groupedItems[category].map(item => (
                  <label key={item.name} className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checkedItems.has(item.name)}
                      onChange={() => toggleItem(item.name)}
                      className="w-4 h-4 text-green-600 bg-gray-100 border-gray-300 rounded focus:ring-2 focus:ring-green-500"
                    />
                    <div className="ml-3 flex-1">
                      <p className={`font-semibold ${checkedItems.has(item.name) ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                        {item.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {item.quantity} {item.unit}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-700">${item.estimatedCost.toFixed(2)}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )
        ))}
      </div>
    </div>
  );
}
