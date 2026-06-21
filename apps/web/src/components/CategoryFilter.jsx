
import React from 'react';
import { cn } from '@/lib/utils';

const CategoryFilter = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-12">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={cn(
            'px-6 py-2 rounded-full font-medium transition-all duration-300 ease-in-out',
            activeCategory === category
              ? 'bg-wine-red text-white shadow-lg shadow-[#800020]/30'
              : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
