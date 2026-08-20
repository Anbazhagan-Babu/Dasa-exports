import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Section from '../common/Section';
import Button from '../common/Button';

const AboutSection = () => {
  return (
    <Section bg="white" className="border-b border-surface-200">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        
        {/* Left Side: Storytelling Imagery (Asymmetric) */}
        <div className="relative">
          {/* Main Image */}
          <div className="relative z-10 rounded-2xl overflow-hidden aspect-4/5 md:aspect-square lg:aspect-4/5 shadow-premium animate-fade-up">
            <img 
              src="/products/moringa.jpg" 
              alt="Dasa Exports organic fields and processing" 
              className="w-full h-full object-cover object-center"
            />
            {/* Subtle Gradient Overlay for premium feel */}
            <div className="absolute inset-0 bg-linear-to-t from-primary-950/40 via-transparent to-transparent" />
          </div>

          {/* Floating Stat Box */}
          <div className="absolute -bottom-6 right-0 sm:-right-4 md:-right-8 lg:-right-12 z-20 bg-white p-6 md:p-8 rounded-2xl shadow-floating border-premium animate-fade-up" style={{ animationDelay: '200ms' }}>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary-50 flex items-center justify-center shrink-0">
                <span className="text-xl md:text-2xl font-display font-bold text-primary-600">15+</span>
              </div>
              <div>
                <p className="font-display font-bold text-surface-950 text-base md:text-lg">Global Reach</p>
                <p className="text-surface-500 text-sm">Countries Exported To</p>
              </div>
            </div>
          </div>
          
          {/* Decorative Background Element */}
          <div className="hidden md:block absolute -top-8 -left-8 w-2/3 h-2/3 bg-surface-100 rounded-3xl -z-10" />
        </div>

        {/* Right Side: Content */}
        <div className="pt-8 md:pt-0 lg:pl-8">
          <div className="animate-fade-up" style={{ animationDelay: '100ms' }}>
            {/* Eyebrow */}
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 border border-primary-100 font-mono text-xs font-semibold text-primary-700 uppercase tracking-[0.2em] mb-6">
              Our Legacy
            </span>
            
            {/* Heading */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-surface-950 leading-[1.15] tracking-tight mb-6">
              Premier agricultural exports from Tamil Nadu, India.
            </h2>
            
            {/* Description */}
            <p className="text-lg text-surface-600 leading-relaxed mb-8">
              Dasa Exports is committed to supplying premium agricultural products, specializing in high-grade tomato powder, organic moringa, turmeric, and dehydrated spices. We bridge the gap between rich Indian agriculture and global market demands.
            </p>

            {/* Feature List */}
            <ul className="space-y-4 mb-10">
              <li className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-accent-500 mr-4 shrink-0" />
                <span className="text-surface-800 font-medium">Internationally certified: ISO 22000, APEDA, FSSAI & HACCP</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-accent-500 mr-4 shrink-0" />
                <span className="text-surface-800 font-medium">Strict quality control from origin to destination</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-accent-500 mr-4 shrink-0" />
                <span className="text-surface-800 font-medium">Reliable logistics with 18–25 days average transit time</span>
              </li>
            </ul>

            {/* CTA */}
            <Link to="/about">
              <Button size="lg" variant="primary" className="group">
                Discover Our Story
                <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>

      </div>
    </Section>
  );
};

export default AboutSection;
