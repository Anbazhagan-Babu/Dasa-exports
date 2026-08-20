import ProductsSection from '../components/sections/ProductsSection';

const Products = () => {
  return (
    <div className="pt-20">
      <div className="bg-primary-950 py-16 md:py-24 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-4 animate-fade-up">Master Catalog</h1>
          <p className="text-surface-300 text-lg animate-fade-up" style={{ animationDelay: '100ms' }}>
            Explore our comprehensive range of premium agricultural exports.
          </p>
        </div>
      </div>
      
      {/* Product Section without its own header, since we have the page header above */}
      <ProductsSection showHeader={false} />
    </div>
  );
};

export default Products;
