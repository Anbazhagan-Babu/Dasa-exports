import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import Button from '../common/Button';

const Footer = () => {
  return (
    <footer className="bg-surface-950 text-surface-400 pt-20 pb-10 border-t border-surface-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block text-2xl font-display font-extrabold text-white tracking-tight mb-6 hover:text-primary-400 transition-colors">
              Dasa Exports
            </Link>
            <p className="text-surface-400 text-sm leading-relaxed mb-8 max-w-sm">
              Premier exporter of high-grade agricultural powders, organic botanicals, and spices from Tamil Nadu, India. ISO 22000, APEDA & FSSAI certified.
            </p>
            <div className="flex space-x-4">
              <Link to="/contact">
                <Button variant="outline" size="sm" className="border-surface-700 text-surface-300 hover:text-white hover:border-surface-400 hover:bg-surface-800">
                  Contact Sales <ArrowRight size={14} className="ml-2" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-6">Company</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-sm hover:text-primary-400 transition-colors">About Us</Link></li>
              <li><Link to="/quality-and-certifications" className="text-sm hover:text-primary-400 transition-colors">Quality & Compliance</Link></li>
              <li><Link to="/contact" className="text-sm hover:text-primary-400 transition-colors">Global Network</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-6">Products</h3>
            <ul className="space-y-4">
              <li><Link to="/products/tomato-powder" className="text-sm hover:text-primary-400 transition-colors">Tomato Powder</Link></li>
              <li><Link to="/products/moringa-powder" className="text-sm hover:text-primary-400 transition-colors">Moringa Powder</Link></li>
              <li><Link to="/products/turmeric-powder" className="text-sm hover:text-primary-400 transition-colors">Turmeric Powder</Link></li>
              <li><Link to="/products" className="text-sm hover:text-primary-400 transition-colors flex items-center">View All <ArrowRight size={12} className="ml-1" /></Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-6">Headquarters</h3>
            <ul className="space-y-5">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-primary-500 mr-3 shrink-0" />
                <span className="text-sm leading-relaxed">Tamil Nadu, India<br/>(Global Export Hub)</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-primary-500 mr-3 shrink-0" />
                <a href="tel:+919894132848" className="text-sm hover:text-white transition-colors">+91-98941-32848</a>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-primary-500 mr-3 shrink-0" />
                <a href="mailto:sales@dasaexports.com" className="text-sm hover:text-white transition-colors">sales@dasaexports.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-surface-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-surface-500 text-xs">
            &copy; {new Date().getFullYear()} Dasa Exports. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <span className="text-surface-500 hover:text-surface-300 text-xs transition-colors cursor-pointer">Privacy Policy</span>
            <span className="text-surface-500 hover:text-surface-300 text-xs transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
