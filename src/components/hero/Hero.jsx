import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, ShieldCheck, Leaf } from 'lucide-react';
import Button from '../common/Button';

const Hero = () => {
  return (
    <section className="relative min-h-svh lg:min-h-[90vh] flex items-center justify-center overflow-hidden bg-primary-950">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/products/catalog-banner.jpg"
          alt="Dasa Exports Global Agricultural Trade"
          className="w-full h-full object-cover object-center opacity-40 scale-105"
        />
        {/* Gradient Overlay for premium text readability */}
        <div className="absolute inset-0 bg-linear-to-r from-primary-950/90 via-primary-950/70 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-primary-950/90 via-transparent to-transparent" />
      </div>

      {/* Content Container */}
      <div className="container-premium relative z-10 pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="max-w-3xl">
          {/* Eyebrow Badge */}
          <div className="animate-fade-up opacity-0" style={{ animationDelay: '100ms' }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 font-mono text-xs font-semibold text-accent-400 uppercase tracking-[0.2em] mb-6">
              <Globe2 size={14} />
              Global Export Partner
            </span>
          </div>

          {/* Headline */}
          <h1 
            className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold text-white leading-[1.1] tracking-tight mb-6 animate-fade-up opacity-0"
            style={{ animationDelay: '200ms' }}
          >
            Premium agricultural <br className="hidden md:block" />
            <span className="text-accent-400">food ingredients.</span>
          </h1>

          {/* Description */}
          <p 
            className="text-lg md:text-xl text-surface-300 leading-relaxed max-w-2xl mb-10 animate-fade-up opacity-0"
            style={{ animationDelay: '300ms' }}
          >
            We source, process, and export high-quality dehydrated vegetables, spices, and organic botanicals. Reliable sourcing and uncompromising quality for international markets.
          </p>

          {/* Actions */}
          <div 
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-fade-up opacity-0"
            style={{ animationDelay: '400ms' }}
          >
            <Link to="/products">
              <Button size="lg" variant="accent" className="w-full sm:w-auto gap-2 group">
                Explore Products
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="ghost" className="w-full sm:w-auto text-white hover:text-white hover:bg-white/10 border border-white/20">
                Request Specifications
              </Button>
            </Link>
          </div>
          
          {/* Trust Indicators */}
          <div 
            className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row flex-wrap gap-6 md:gap-12 animate-fade-up opacity-0"
            style={{ animationDelay: '500ms' }}
          >
            <div className="flex items-center gap-3 text-white/80">
              <ShieldCheck className="text-primary-400 shrink-0" size={24} />
              <span className="text-sm font-semibold uppercase tracking-wider">ISO Certified</span>
            </div>
            <div className="flex items-center gap-3 text-white/80">
              <Leaf className="text-primary-400 shrink-0" size={24} />
              <span className="text-sm font-semibold uppercase tracking-wider">100% Natural</span>
            </div>
            <div className="flex items-center gap-3 text-white/80">
              <Globe2 className="text-primary-400 shrink-0" size={24} />
              <span className="text-sm font-semibold uppercase tracking-wider">Global Shipping</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
