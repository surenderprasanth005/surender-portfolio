'use client';

import { FadeIn } from '@/components/FadeIn';

const services = [
  {
    number: '01',
    name: 'Data Visualization & BI',
    description:
      'Crafting clean, intuitive dashboards with robust reporting, clear metrics hierarchy, and actionable insights tailored to stakeholder decision-making.',
  },
  {
    number: '02',
    name: 'Statistical Analysis & Modeling',
    description:
      'Extracting meaningful patterns from complex datasets using statistical testing, regression analysis, and predictive modeling to inform strategy.',
  },
  {
    number: '03',
    name: 'Dashboard Design & Reporting',
    description:
      'Building interactive, real-time BI dashboards that translate raw metrics into clean, executive-ready performance reports.',
  },
  {
    number: '04',
    name: 'Data Pipeline & ETL Optimization',
    description:
      'Designing clean, structured data pipelines and automated ETL workflows to maintain high data integrity and reliability.',
  },
  {
    number: '05',
    name: 'Cross-Platform User Analytics',
    description:
      'Instrumenting and analyzing multi-touchpoint user journeys across web and mobile to optimize digital onboarding flows.',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      {/* Heading */}
      <FadeIn delay={0} y={40} className="mb-16 sm:mb-20 md:mb-28">
        <h2 className="font-black uppercase text-[clamp(3rem,12vw,160px)] text-center leading-none">
          Services
        </h2>
      </FadeIn>

      {/* Services List */}
      <div className="max-w-5xl mx-auto">
        {services.map((service, idx) => (
          <FadeIn
            key={service.number}
            delay={idx * 0.1}
            y={20}
            className="border-b border-[rgba(12,12,12,0.15)] last:border-0 py-8 sm:py-10 md:py-12 flex gap-6 sm:gap-8 md:gap-12"
          >
            <div className="flex-shrink-0">
              <p className="font-black text-[clamp(3rem,10vw,140px)] leading-none text-[#0C0C0C]">
                {service.number}
              </p>
            </div>
            <div className="flex-1 flex flex-col gap-2 sm:gap-3">
              <h3 className="font-medium uppercase text-[clamp(1rem,2.2vw,2.1rem)] leading-tight text-[#0C0C0C]">
                {service.name}
              </h3>
              <p className="font-light leading-relaxed text-[clamp(0.85rem,1.6vw,1.25rem)] opacity-60 max-w-2xl">
                {service.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
