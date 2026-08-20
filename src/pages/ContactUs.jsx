import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Section from '../components/common/Section';
import Button from '../components/common/Button';

const ContactUs = () => {
  return (
    <div className="pt-20 bg-surface-50 min-h-screen">
      <Section className="py-12 md:py-16">
        
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-up">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 border border-primary-100 font-mono text-xs font-semibold text-primary-700 uppercase tracking-[0.2em] mb-6">
            Global Sales & Support
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-surface-950 mb-6 tracking-tight">
            Let's build a global partnership.
          </h1>
          <p className="text-lg text-surface-600">
            Whether you need a custom quote, specification sheets, or bulk samples, our export team is ready to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 animate-fade-up" style={{ animationDelay: '100ms' }}>
          
          {/* Contact Information Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-primary-950 text-white rounded-3xl p-8 md:p-10 shadow-premium h-full">
              <h3 className="font-display text-2xl font-bold mb-8">Headquarters</h3>
              
              <ul className="space-y-8">
                <li className="flex items-start group">
                  <div className="w-12 h-12 rounded-full bg-primary-800 flex items-center justify-center shrink-0 mr-4 transition-colors group-hover:bg-primary-700">
                    <MapPin className="text-accent-400" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-surface-400 font-semibold uppercase tracking-wider mb-1">Location</p>
                    <p className="text-base leading-relaxed">Tamil Nadu, India<br/>(Global Export Hub)</p>
                  </div>
                </li>
                
                <li className="flex items-start group">
                  <div className="w-12 h-12 rounded-full bg-primary-800 flex items-center justify-center shrink-0 mr-4 transition-colors group-hover:bg-primary-700">
                    <Phone className="text-accent-400" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-surface-400 font-semibold uppercase tracking-wider mb-1">Direct Line</p>
                    <a href="tel:+919894132848" className="text-base hover:text-accent-400 transition-colors">+91 98941 32848</a>
                  </div>
                </li>
                
                <li className="flex items-start group">
                  <div className="w-12 h-12 rounded-full bg-primary-800 flex items-center justify-center shrink-0 mr-4 transition-colors group-hover:bg-primary-700">
                    <Mail className="text-accent-400" size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-surface-400 font-semibold uppercase tracking-wider mb-1">Export Sales</p>
                    <a href="mailto:sales@dasaexports.com" className="text-base hover:text-accent-400 transition-colors">sales@dasaexports.com</a>
                  </div>
                </li>
              </ul>

              <div className="mt-12 pt-8 border-t border-primary-800">
                <p className="text-sm text-surface-400 mb-2">Business Hours (IST)</p>
                <p className="font-semibold">Monday - Saturday: 9:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 md:p-10 border-premium shadow-sm">
            <h3 className="font-display text-2xl font-bold text-surface-950 mb-6">Request a Quotation</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-semibold text-surface-700">Full Name *</label>
                  <input type="text" id="name" required className="w-full h-12 px-4 rounded-xl border border-surface-200 bg-surface-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="company" className="block text-sm font-semibold text-surface-700">Company Name *</label>
                  <input type="text" id="company" required className="w-full h-12 px-4 rounded-xl border border-surface-200 bg-surface-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all" placeholder="Acme Imports Ltd" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-semibold text-surface-700">Work Email *</label>
                  <input type="email" id="email" required className="w-full h-12 px-4 rounded-xl border border-surface-200 bg-surface-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all" placeholder="john@company.com" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="block text-sm font-semibold text-surface-700">Phone / WhatsApp</label>
                  <input type="tel" id="phone" className="w-full h-12 px-4 rounded-xl border border-surface-200 bg-surface-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all" placeholder="+1 (555) 000-0000" />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="product" className="block text-sm font-semibold text-surface-700">Product of Interest</label>
                <select id="product" className="w-full h-12 px-4 rounded-xl border border-surface-200 bg-surface-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-surface-700">
                  <option value="tomato">Tomato Powder</option>
                  <option value="moringa">Moringa Powder</option>
                  <option value="turmeric">Turmeric Powder</option>
                  <option value="beetroot">Beetroot Powder</option>
                  <option value="onion">Onion Powder</option>
                  <option value="garlic">Garlic Powder</option>
                  <option value="millet">Premium Export Millet</option>
                  <option value="other">Other / Multiple</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-semibold text-surface-700">Message / Specifications *</label>
                <textarea id="message" required rows={4} className="w-full p-4 rounded-xl border border-surface-200 bg-surface-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none" placeholder="Please specify target destination, quantity required, and any specific packaging needs..." />
              </div>

              <Button type="submit" size="lg" className="w-full group">
                Send Inquiry
                <Send size={18} className="ml-2 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Button>
            </form>
          </div>
          
        </div>
      </Section>
    </div>
  );
};

export default ContactUs;
