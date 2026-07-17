import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Solution, trackEvent } from '@/data/solutions';

interface BasketItem {
  solution: Solution;
  quantity: number;
}

interface BasketContextType {
  items: BasketItem[];
  addItem: (solution: Solution) => void;
  removeItem: (solutionId: string) => void;
  clearBasket: () => void;
  isInBasket: (solutionId: string) => boolean;
  totalItems: number;
}

const BasketContext = createContext<BasketContextType | undefined>(undefined);

export const BasketProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<BasketItem[]>([]);

  const addItem = useCallback((solution: Solution) => {
    setItems(prev => {
      if (prev.find(i => i.solution.id === solution.id)) return prev;
      trackEvent('solution_added_to_basket', { solutionId: solution.id, solutionName: solution.name });
      return [...prev, { solution, quantity: 1 }];
    });
  }, []);

  const removeItem = useCallback((solutionId: string) => {
    setItems(prev => prev.filter(i => i.solution.id !== solutionId));
  }, []);

  const clearBasket = useCallback(() => setItems([]), []);

  const isInBasket = useCallback((solutionId: string) => {
    return items.some(i => i.solution.id === solutionId);
  }, [items]);

  return (
    <BasketContext.Provider value={{ items, addItem, removeItem, clearBasket, isInBasket, totalItems: items.length }}>
      {children}
    </BasketContext.Provider>
  );
};

export const useBasket = () => {
  const context = useContext(BasketContext);
  if (!context) throw new Error('useBasket must be used within BasketProvider');
  return context;
};
