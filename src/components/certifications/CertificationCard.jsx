import { FileText, ExternalLink } from 'lucide-react';
import { Card } from '../common/Card';

const CertificationCard = ({ cert, onClick }) => {
  return (
    <Card 
      className="h-full group hover:border-primary-200 transition-all duration-500 flex flex-col"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center shrink-0 border border-primary-100">
          <FileText size={24} />
        </div>
        <span className="font-mono text-xs font-semibold text-surface-500 bg-surface-100 px-3 py-1 rounded-full border border-surface-200 shrink-0">
          {cert.code}
        </span>
      </div>

      <div className="grow flex flex-col">
        <h3 className="font-display text-xl font-bold text-surface-950 mb-1 group-hover:text-primary-700 transition-colors">
          {cert.name}
        </h3>
        <p className="text-sm font-semibold text-accent-600 mb-4 uppercase tracking-wider">
          {cert.issuer}
        </p>
        <p className="text-surface-600 text-sm leading-relaxed mb-8 grow">
          {cert.description}
        </p>

        {cert.image && (
          <button 
            onClick={() => onClick(cert)}
            className="mt-auto flex items-center text-primary-600 font-semibold text-sm group-hover:text-primary-800 transition-colors w-max focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-sm"
            aria-label={`View ${cert.name} certificate`}
          >
            View Certificate
            <ExternalLink size={16} className="ml-2 transition-transform group-hover:translate-x-1" />
          </button>
        )}
      </div>
    </Card>
  );
};

export default CertificationCard;
