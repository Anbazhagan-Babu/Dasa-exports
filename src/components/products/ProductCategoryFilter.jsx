import { cn } from '../../utils/cn';

const ProductCategoryFilter = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div 
      className="flex flex-row overflow-x-auto hide-scrollbar snap-x snap-mandatory items-center justify-start md:justify-center md:flex-wrap gap-2 md:gap-3 mb-10 md:mb-16 pb-4 md:pb-0"
      role="tablist"
      aria-label="Product Categories"
    >
      {categories.map((category) => {
        const isActive = activeCategory === category.id;
        
        return (
          <button
            key={category.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onCategoryChange(category.id)}
            className={cn(
              "px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 snap-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500",
              isActive 
                ? "bg-primary-900 text-white shadow-md" 
                : "bg-white text-surface-600 border border-surface-200 hover:border-primary-300 hover:text-primary-700 hover:bg-primary-50"
            )}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
};

export default ProductCategoryFilter;
