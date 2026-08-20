import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import Section from '../components/common/Section';
import Button from '../components/common/Button';
import { PRODUCTS } from '../data/products';

const ProductDetails = () => {
  const { slug } = useParams();
  const product = PRODUCTS.find(p => p.slug === slug);

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div className="pt-20 bg-surface-50 min-h-screen">
      <Section className="py-12 md:py-16">
        <div className="mb-8 animate-fade-up">
          <Link to="/products" className="inline-flex items-center text-surface-500 hover:text-primary-700 font-medium text-sm transition-colors">
            <ArrowLeft size={16} className="mr-2" />
            Back to Catalog
          </Link>
        </div>

        <div className="bg-white rounded-3xl border-premium p-6 md:p-10 lg:p-12 shadow-sm animate-fade-up" style={{ animationDelay: '100ms' }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            
            {/* Product Image Gallery */}
            <div className="space-y-6">
              <div className="aspect-square rounded-2xl overflow-hidden bg-surface-100 border border-surface-200">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Thumbnail row (placeholder for multiple images) */}
              {product.gallery.length > 1 && (
                <div className="flex gap-4">
                  {product.gallery.map((img, i) => (
                    <div key={i} className="w-20 h-20 rounded-xl overflow-hidden border-2 border-primary-500 cursor-pointer">
                      <img src={img} alt={`${product.name} thumbnail`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div className="mb-6">
                <span className="inline-block px-3 py-1 rounded-full bg-surface-100 text-surface-600 font-mono text-xs font-semibold uppercase tracking-widest mb-4">
                  {product.category.replace('-', ' ')}
                </span>
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-surface-950 mb-4">
                  {product.name}
                </h1>
                <p className="text-lg text-surface-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-8 border-y border-surface-100 py-8">
                {/* Specifications */}
                <div>
                  <h3 className="font-display text-xl font-bold text-surface-900 mb-4">Specifications</h3>
                  <ul className="space-y-3">
                    {product.specifications.map((spec, index) => (
                      <li key={index} className="flex justify-between border-b border-surface-100 pb-2">
                        <span className="text-surface-500 text-sm">{spec.label}</span>
                        <span className="font-semibold text-surface-800 text-sm">{spec.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Applications & Certs */}
                <div>
                  <h3 className="font-display text-xl font-bold text-surface-900 mb-4">Applications</h3>
                  <ul className="space-y-2 mb-6">
                    {product.applications.map((app, index) => (
                      <li key={index} className="flex items-start text-sm text-surface-600">
                        <CheckCircle2 size={16} className="text-accent-500 mr-2 mt-0.5 shrink-0" />
                        {app}
                      </li>
                    ))}
                  </ul>
                  
                  <h3 className="font-display font-bold text-surface-900 mb-3 text-sm uppercase tracking-wider">Certifications</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.certifications.map((cert, index) => (
                      <span key={index} className="inline-flex items-center px-2.5 py-1 rounded bg-primary-50 text-primary-700 text-xs font-bold border border-primary-100">
                        <ShieldCheck size={12} className="mr-1" />
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="mt-auto">
                <div className="bg-surface-50 p-6 rounded-2xl border border-surface-200">
                  <p className="text-sm text-surface-600 mb-4">Ready for bulk export? Request a custom quote and specification sheet.</p>
                  <Link to="/contact">
                    <Button size="lg" className="w-full sm:w-auto">Request Quotation</Button>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default ProductDetails;
