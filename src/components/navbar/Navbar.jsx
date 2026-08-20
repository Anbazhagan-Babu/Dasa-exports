import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ChevronRight, ArrowRight } from 'lucide-react';
import { cn } from '../../utils/cn';
import Button from '../common/Button';
import { CATEGORIES, PRODUCTS } from '../../data/products';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
    setMobileProductsOpen(false);
  }, [location.pathname]);

  const transparentState = isHome && !isScrolled;

  // Process data for Mega Menu (excluding 'all' category)
  const menuCategories = CATEGORIES.filter(c => c.id !== 'all').map(category => {
    return {
      ...category,
      products: PRODUCTS.filter(p => p.category === category.id)
    };
  });

  return (
    <nav 
      className={cn(
        "fixed w-full z-50 transition-all duration-500 ease-in-out top-0 left-0",
        transparentState 
          ? "bg-transparent py-5" 
          : "bg-white/95 backdrop-blur-md shadow-subtle border-b border-surface-200 py-3"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <div className="shrink-0 flex items-center z-20">
            <Link 
              to="/" 
              className={cn(
                "text-2xl md:text-3xl font-display font-extrabold tracking-tight transition-colors duration-300",
                transparentState ? "text-white" : "text-primary-950"
              )}
            >
              Dasa Exports
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-2 z-20">
            <Link
              to="/about"
              className={cn(
                "px-4 py-2 rounded-full font-medium text-sm transition-all duration-300",
                transparentState 
                  ? "text-white/90 hover:text-white hover:bg-white/10" 
                  : "text-surface-600 hover:text-primary-900 hover:bg-surface-50"
              )}
            >
              About
            </Link>

            {/* Products Mega Menu Trigger */}
            <div className="group">
              <Link
                to="/products"
                className={cn(
                  "px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 flex items-center gap-1",
                  transparentState 
                    ? "text-white/90 hover:text-white hover:bg-white/10" 
                    : "text-surface-600 hover:text-primary-900 hover:bg-surface-50"
                )}
              >
                Products
                <ChevronDown size={14} className="transition-transform duration-300 group-hover:rotate-180" />
              </Link>
              
              {/* Mega Menu Dropdown */}
              <div className="absolute top-full left-0 w-full pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out pointer-events-none group-hover:pointer-events-auto">
                <div className="bg-white rounded-2xl shadow-floating border-premium overflow-hidden">
                  <div className="grid grid-cols-4 p-8 gap-8">
                    {menuCategories.map((cat) => (
                      <div key={cat.id} className="flex flex-col">
                        <div className="border-b border-surface-100 pb-3 mb-4 flex items-center justify-between group/cat">
                          <h4 className="font-display font-bold text-surface-950 tracking-wide">
                            {cat.label}
                          </h4>
                        </div>
                        <ul className="space-y-3 grow">
                          {cat.products.map(product => (
                            <li key={product.id}>
                              <Link 
                                to={`/products/${product.slug}`}
                                className="group/link flex items-center text-sm text-surface-600 hover:text-primary-700 transition-colors"
                              >
                                <div className="w-1.5 h-1.5 rounded-full bg-surface-300 mr-3 transition-all duration-300 group-hover/link:bg-primary-500 group-hover/link:scale-150" />
                                <span className="truncate">{product.name}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        {cat.products.length > 0 && (
                          <div className="mt-6 pt-4 border-t border-surface-50">
                            <Link 
                              to={`/products?category=${cat.id}`}
                              className="text-xs font-semibold uppercase tracking-wider text-primary-600 flex items-center hover:text-primary-800 transition-colors"
                            >
                              View All <ArrowRight size={14} className="ml-1" />
                            </Link>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Link
              to="/quality-and-certifications"
              className={cn(
                "px-4 py-2 rounded-full font-medium text-sm transition-all duration-300",
                transparentState 
                  ? "text-white/90 hover:text-white hover:bg-white/10" 
                  : "text-surface-600 hover:text-primary-900 hover:bg-surface-50"
              )}
            >
              Certifications
            </Link>
            
            <Link
              to="/contact"
              className={cn(
                "px-4 py-2 rounded-full font-medium text-sm transition-all duration-300",
                transparentState 
                  ? "text-white/90 hover:text-white hover:bg-white/10" 
                  : "text-surface-600 hover:text-primary-900 hover:bg-surface-50"
              )}
            >
              Contact
            </Link>
            
            <div className="pl-4 ml-2 border-l border-surface-200">
              <Link to="/contact">
                <Button 
                  variant={transparentState ? "accent" : "primary"} 
                  size="md"
                  className={cn(
                    "ml-2", 
                    transparentState ? "bg-white text-primary-950 hover:bg-surface-50" : ""
                  )}
                >
                  Request Quote
                </Button>
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center z-20">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "p-2 rounded-full focus:outline-none transition-colors",
                transparentState 
                  ? "text-white hover:bg-white/10" 
                  : "text-surface-900 hover:bg-surface-100"
              )}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={cn(
          "lg:hidden fixed inset-x-0 top-18 bg-white border-b border-surface-200 shadow-floating transition-all duration-300 origin-top overflow-y-auto hide-scrollbar z-10",
          isOpen ? "h-[calc(100vh-72px)] opacity-100" : "h-0 opacity-0 border-transparent shadow-none"
        )}
      >
        <div className="px-4 py-6 flex flex-col pb-24">
          <Link
            to="/about"
            className="px-4 py-4 border-b border-surface-100 text-base font-semibold text-surface-900 hover:text-primary-700 transition-colors"
          >
            About
          </Link>
          
          {/* Mobile Products Accordion */}
          <div className="border-b border-surface-100">
            <button 
              onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
              className="w-full px-4 py-4 flex items-center justify-between text-base font-semibold text-surface-900 hover:text-primary-700 transition-colors"
            >
              <span>Products</span>
              <ChevronDown 
                size={18} 
                className={cn(
                  "transition-transform duration-300",
                  mobileProductsOpen ? "rotate-180 text-primary-600" : "text-surface-400"
                )} 
              />
            </button>
            
            <div 
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out bg-surface-50 rounded-xl mx-2 mb-2",
                mobileProductsOpen ? "max-h-250 opacity-100 py-2" : "max-h-0 opacity-0"
              )}
            >
              {menuCategories.map(cat => (
                <div key={cat.id} className="mb-4 last:mb-0 px-4">
                  <h4 className="text-sm font-bold text-surface-900 uppercase tracking-wider mb-2 pt-2">
                    {cat.label}
                  </h4>
                  <ul className="space-y-1">
                    {cat.products.map(product => (
                      <li key={product.id}>
                        <Link
                          to={`/products/${product.slug}`}
                          className="block py-2 text-sm text-surface-600 hover:text-primary-700"
                        >
                          {product.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="px-4 pb-2 pt-4">
                <Link to="/products" className="text-sm font-bold text-primary-600 flex items-center">
                  View Master Catalog <ArrowRight size={14} className="ml-1" />
                </Link>
              </div>
            </div>
          </div>

          <Link
            to="/quality-and-certifications"
            className="px-4 py-4 border-b border-surface-100 text-base font-semibold text-surface-900 hover:text-primary-700 transition-colors"
          >
            Certifications
          </Link>
          
          <Link
            to="/contact"
            className="px-4 py-4 text-base font-semibold text-surface-900 hover:text-primary-700 transition-colors"
          >
            Contact
          </Link>

          <div className="pt-8 px-4">
            <Link to="/contact" className="block w-full">
              <Button variant="primary" className="w-full h-12 text-base shadow-premium">
                Request Custom Quote
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
