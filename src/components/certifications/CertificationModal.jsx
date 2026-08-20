import { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '../../utils/cn';

const CertificationModal = ({ isOpen, onClose, cert }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !cert) return null;

  return (
    <div 
      className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-surface-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-floating w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-fade-up" style={{ animationDuration: '400ms' }}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 md:p-6 border-b border-surface-200">
          <div>
            <h3 id="modal-title" className="font-display font-bold text-xl text-surface-950">
              {cert.name}
            </h3>
            <p className="text-surface-500 text-sm">{cert.issuer}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full text-surface-500 hover:text-surface-900 hover:bg-surface-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>
        </div>

        {/* Image Container */}
        <div className="p-4 md:p-6 overflow-y-auto bg-surface-50 grow flex justify-center items-center">
          <img 
            src={cert.image} 
            alt={`${cert.name} official document`} 
            className="max-w-full h-auto object-contain rounded-lg border border-surface-200 shadow-sm"
          />
        </div>
      </div>
    </div>
  );
};

export default CertificationModal;
