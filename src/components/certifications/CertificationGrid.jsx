import { useState } from 'react';
import CertificationCard from './CertificationCard';
import CertificationModal from './CertificationModal';

const CertificationGrid = ({ certifications }) => {
  const [selectedCert, setSelectedCert] = useState(null);

  if (!certifications || certifications.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {certifications.map((cert, index) => (
          <div 
            key={cert.id}
            className="animate-fade-up opacity-0"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CertificationCard 
              cert={cert} 
              onClick={setSelectedCert} 
            />
          </div>
        ))}
      </div>

      <CertificationModal 
        isOpen={!!selectedCert} 
        onClose={() => setSelectedCert(null)}
        cert={selectedCert}
      />
    </>
  );
};

export default CertificationGrid;
