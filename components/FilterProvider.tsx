'use client';

import { createContext, useContext, useState } from 'react';
import type { Category } from '@/content/site';

type Filter = 'all' | Category;
const FilterContext = createContext<{ active: Filter; setActive: (f: Filter) => void }>({
  active: 'all',
  setActive: () => {},
});

export function FilterProvider({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState<Filter>('all');
  return (
    <FilterContext.Provider value={{ active, setActive }}>
      {children}
    </FilterContext.Provider>
  );
}

export const useFilter = () => useContext(FilterContext);
