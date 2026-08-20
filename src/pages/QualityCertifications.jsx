import CertificationsSection from '../components/sections/CertificationsSection';

const QualityCertifications = () => {
  return (
    <div className="pt-20 bg-surface-50 min-h-screen">
      <div className="bg-primary-950 py-16 md:py-24 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-display font-extrabold text-white mb-4 animate-fade-up">Quality & Compliance</h1>
          <p className="text-surface-300 text-lg animate-fade-up" style={{ animationDelay: '100ms' }}>
            Uncompromising standards from farm to global destination.
          </p>
        </div>
      </div>
      
      <CertificationsSection showHeader={false} bg="white" />
    </div>
  );
};

export default QualityCertifications;
