import { Leaf, ShieldCheck, Globe, Ship } from 'lucide-react';
import Section from '../common/Section';
import SectionHeader from '../common/SectionHeader';

const PROCESS_STEPS = [
  {
    icon: <Leaf size={28} />,
    step: "01",
    title: "Origin Selection",
    desc: "We source high-quality agricultural materials directly from trusted farms, ensuring Grade A standards from the ground up.",
    metric: "Standard · Grade A"
  },
  {
    icon: <ShieldCheck size={28} />,
    step: "02",
    title: "Quality Control",
    desc: "Rigorous testing and processing under strict hygiene standards to meet global export requirements.",
    metric: "ISO 22000 · FSSAI"
  },
  {
    icon: <Globe size={28} />,
    step: "03",
    title: "Global Export",
    desc: "Reliable logistics and documentation management for seamless international trade and customs clearance.",
    metric: "Reach · 15+ countries"
  },
  {
    icon: <Ship size={28} />,
    step: "04",
    title: "Destination Delivery",
    desc: "Efficient packaging and worldwide shipping, tracked door-to-port to ensure freshness and timeliness.",
    metric: "Transit · 18–25 days"
  }
];

const ExportProcessSection = () => {
  return (
    <Section bg="default" id="export-process" className="overflow-hidden">
      <SectionHeader 
        badge="Export Process"
        title="From Farm to Global Port"
        description="Our streamlined supply chain ensures that premium Indian agricultural products reach your destination safely, reliably, and on time."
      />

      <div className="relative mt-16 md:mt-24">
        {/* Connecting Line (Desktop) */}
        <div className="hidden lg:block absolute top-11 left-0 right-0 h-px bg-surface-200" aria-hidden="true" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {PROCESS_STEPS.map((item, index) => (
            <div 
              key={item.step}
              className="relative group animate-fade-up opacity-0"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Icon Node */}
              <div className="relative z-10 w-24 h-24 mb-8 bg-white border-2 border-surface-100 rounded-2xl flex flex-col items-center justify-center text-primary-600 transition-all duration-500 group-hover:-translate-y-2 group-hover:border-primary-500 group-hover:shadow-premium mx-auto lg:mx-0">
                {item.icon}
                <span className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-surface-950 text-white flex items-center justify-center text-xs font-bold font-mono border-4 border-surface-50 transition-colors group-hover:bg-primary-600">
                  {item.step}
                </span>
              </div>

              {/* Content */}
              <div className="text-center lg:text-left">
                <h3 className="text-xl font-display font-bold text-surface-950 mb-3">{item.title}</h3>
                <p className="text-surface-600 leading-relaxed mb-6">{item.desc}</p>
                <div className="inline-block px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-mono font-semibold uppercase tracking-wider border border-primary-100">
                  {item.metric}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default ExportProcessSection;
