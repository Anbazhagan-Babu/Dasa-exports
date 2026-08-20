import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <Link 
      to={`/products/${product.slug}`} 
      className="group flex flex-col h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-2xl"
    >
      <div className="relative overflow-hidden rounded-2xl bg-surface-100 mb-5 aspect-4/3 shrink-0 shadow-subtle group-hover:shadow-premium transition-shadow duration-500">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
        <span className="absolute top-4 left-4 font-mono text-[10px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-surface-900 shadow-sm border border-surface-200">
          {product.category.replace('-', ' ')}
        </span>
      </div>
      
      <div className="grow flex flex-col px-1">
        <h3 className="text-xl md:text-2xl font-display font-bold text-surface-950 mb-3 group-hover:text-primary-700 transition-colors duration-300">
          {product.name}
        </h3>
        <p className="text-surface-600 text-sm leading-relaxed mb-6">
          {product.shortDescription}
        </p>
        <div className="mt-auto flex items-center text-primary-600 font-semibold text-sm group-hover:text-primary-800 transition-colors">
          View Specifications
          <ArrowRight size={16} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
