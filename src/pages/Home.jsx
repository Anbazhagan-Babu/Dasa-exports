import Hero from '../components/hero/Hero';
import AboutSection from '../components/sections/AboutSection';
import ExportProcessSection from '../components/sections/ExportProcessSection';
import ProductsSection from '../components/sections/ProductsSection';
import CertificationsSection from '../components/sections/CertificationsSection';
import CtaSection from '../components/sections/CtaSection';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <AboutSection />
      <ExportProcessSection />
      <ProductsSection limit={4} />
      <CertificationsSection bg="white" />
      <CtaSection />
    </div>
  );
};

export default Home;
