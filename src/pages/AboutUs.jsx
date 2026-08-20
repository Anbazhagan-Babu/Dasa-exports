import AboutSection from '../components/sections/AboutSection';
import ExportProcessSection from '../components/sections/ExportProcessSection';
import CertificationsSection from '../components/sections/CertificationsSection';

const AboutUs = () => {
  return (
    <div className="pt-20 bg-surface-50 min-h-screen">
      <div className="bg-primary-950 py-16 md:py-24 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-4 animate-fade-up">Our Legacy</h1>
          <p className="text-surface-300 text-lg animate-fade-up" style={{ animationDelay: '100ms' }}>
            Bridging the gap between rich Indian agriculture and global market demands.
          </p>
        </div>
      </div>
      
      <AboutSection />
      <ExportProcessSection />
      <CertificationsSection bg="white" limit={3} />
    </div>
  );
};

export default AboutUs;
