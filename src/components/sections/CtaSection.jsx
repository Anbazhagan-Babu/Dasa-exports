import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Section from '../common/Section';
import Button from '../common/Button';

const CtaSection = () => {
  return (
    <Section bg="dark" className="relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-primary-800/50 blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-accent-900/30 blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-white leading-tight tracking-tight mb-6 animate-fade-up">
          Ready to source premium agricultural ingredients?
        </h2>
        <p className="text-lg md:text-xl text-surface-300 leading-relaxed mb-10 max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: '100ms' }}>
          Partner with Dasa Exports for reliable, certified, and high-quality global supply. Let us help you fulfill your bulk export requirements seamlessly.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '200ms' }}>
          <Link to="/contact" className="w-full sm:w-auto">
            <Button size="lg" variant="accent" className="w-full group">
              Request a Custom Quote
              <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link to="/products" className="w-full sm:w-auto">
            <Button size="lg" variant="ghost" className="w-full text-white hover:bg-white/10 border border-white/20">
              Browse Master Catalog
            </Button>
          </Link>
        </div>
      </div>
    </Section>
  );
};

export default CtaSection;
