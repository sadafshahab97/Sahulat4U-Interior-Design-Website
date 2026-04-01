import FadeInUp from './FadeInUp';
import { PenTool, Sofa, Hammer } from 'lucide-react';

const services = [
  {
    icon: PenTool,
    title: 'Architectural Planning',
    description: 'Meticulous spatial planning and architectural detailing that forms the foundation of every luxurious space we create.',
  },
  {
    icon: Sofa,
    title: 'Luxury Decor',
    description: 'Curated selection of premium furnishings, bespoke art pieces, and exquisite materials sourced globally for your unique aesthetic.',
  },
  {
    icon: Hammer,
    title: 'Renovation',
    description: 'Complete transformation of existing spaces with uncompromising attention to detail and flawless execution by master craftsmen.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <FadeInUp>
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">Our Expertise</h2>
            <div className="w-16 h-px bg-gold mx-auto mb-6"></div>
            <p className="text-gray-500 max-w-2xl mx-auto font-light">
              Comprehensive design services tailored to elevate your lifestyle and reflect your personal narrative.
            </p>
          </div>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {services.map((service, index) => (
            <FadeInUp key={service.title} delay={index * 0.2} className="text-center group">
              <div className="w-20 h-20 mx-auto border border-gold/30 rounded-full flex items-center justify-center mb-8 group-hover:bg-gold transition-colors duration-500">
                <service.icon className="w-8 h-8 text-gold group-hover:text-white transition-colors duration-500" strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-serif text-charcoal mb-4">{service.title}</h3>
              <p className="text-gray-500 font-light leading-relaxed">
                {service.description}
              </p>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
