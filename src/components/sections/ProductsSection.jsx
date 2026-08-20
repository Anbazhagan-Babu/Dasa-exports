import { useState } from 'react';
import Section from '../common/Section';
import SectionHeader from '../common/SectionHeader';
import ProductCategoryFilter from '../products/ProductCategoryFilter';
import ProductGrid from '../products/ProductGrid';
import { PRODUCTS, CATEGORIES } from '../../data/products';

const ProductsSection = ({ showHeader = true, limit = 0 }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProducts = PRODUCTS.filter((product) => 
    activeCategory === 'all' || product.category === activeCategory
  );

  const displayProducts = limit > 0 ? filteredProducts.slice(0, limit) : filteredProducts;

  return (
    <Section bg="default" id="products-catalog">
      {showHeader && (
        <SectionHeader 
          badge="Global Catalog"
          title="Premium Agricultural Exports"
          description="Explore our comprehensively graded, thoroughly tested, and safely packaged export products ready for global distribution."
        />
      )}

      <ProductCategoryFilter 
        categories={CATEGORIES}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <ProductGrid products={displayProducts} />
    </Section>
  );
};

export default ProductsSection;
