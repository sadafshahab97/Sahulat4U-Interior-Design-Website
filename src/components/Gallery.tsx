import FadeInUp from './FadeInUp';

const projects = [
  {
    id: 1,
    title: 'Modern DHA Villa',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2940&auto=format&fit=crop',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 2,
    title: 'Commercial Office Space',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2869&auto=format&fit=crop',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 3,
    title: 'Clifton Penthouse',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2940&auto=format&fit=crop',
    span: 'md:col-span-1 md:row-span-2',
  },
  {
    id: 4,
    title: 'Zamzama Boutique',
    category: 'Retail',
    image: 'https://images.unsplash.com/photo-1555529771-835f59fc5efe?q=80&w=2787&auto=format&fit=crop',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 5,
    title: 'KDA Executive Lounge',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2940&auto=format&fit=crop',
    span: 'md:col-span-2 md:row-span-1',
  },
];

export default function Gallery() {
  return (
    <section id="portfolio" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <FadeInUp>
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-4">Selected Works</h2>
          <div className="w-16 h-px bg-gold mx-auto mb-6"></div>
          <p className="text-gray-500 max-w-2xl mx-auto font-light">
            A curated collection of our most distinguished interior design projects across Karachi's premier locations.
          </p>
        </div>
      </FadeInUp>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
        {projects.map((project, index) => (
          <FadeInUp key={project.id} delay={index * 0.1} className={`relative group overflow-hidden ${project.span}`}>
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${project.image})` }}
            />
            <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/60 transition-colors duration-500" />
            
            <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-4 group-hover:translate-y-0">
              <p className="text-gold text-xs tracking-widest uppercase mb-2">{project.category}</p>
              <h3 className="text-white text-2xl font-serif">{project.title}</h3>
            </div>
          </FadeInUp>
        ))}
      </div>
      
      <FadeInUp delay={0.4} className="mt-12 text-center">
        <a href="#contact" className="inline-block border-b border-charcoal pb-1 text-sm tracking-widest uppercase hover:text-gold hover:border-gold transition-colors">
          View Full Portfolio
        </a>
      </FadeInUp>
    </section>
  );
}
