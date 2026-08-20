import Section from '../common/Section';
import SectionHeader from '../common/SectionHeader';
import CertificationGrid from '../certifications/CertificationGrid';
import { CERTIFICATIONS } from '../../data/certifications';

const CertificationsSection = ({ showHeader = true, limit = 0, bg = "surface" }) => {
  const displayCerts = limit > 0 ? CERTIFICATIONS.slice(0, limit) : CERTIFICATIONS;

  return (
    <Section bg={bg} id="quality-assurance">
      {showHeader && (
        <SectionHeader 
          badge="Quality Assurance"
          title="Internationally Certified Standards"
          description="Our commitment to excellence is verified by globally recognized organizations. We adhere to strict quality control, hygiene, and export safety compliance."
        />
      )}

      <CertificationGrid certifications={displayCerts} />
    </Section>
  );
};

export default CertificationsSection;
