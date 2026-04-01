import { useState } from 'react';
import FadeInUp from './FadeInUp';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const testimonials = [
  {
    id: 1,
    text: "Sahulat4u transformed our DHA villa into a sanctuary of elegance. Their attention to detail and understanding of 'quiet luxury' is unparalleled in Karachi.",
    author: "Ayesha M.",
    role: "Homeowner, DHA Phase 8"
  },
  {
    id: 2,
    text: "The architectural planning and execution for our corporate office was flawless. They perfectly balanced professional functionality with high-end aesthetics.",
    author: "Tariq S.",
    role: "CEO, Tech Innovations"
  },
  {
    id: 3,
    text: "From the bespoke furniture selection to the subtle lighting design, every element in our penthouse speaks of sophisticated taste. Exceptional service.",
    author: "Zainab R.",
    role: "Resident, Clifton"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-32 bg-charcoal text-white relative overflow-hidden">
      {/* Subtle background pattern/texture could go here */}
      
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 text-center">
        <FadeInUp>
          <Quote className="w-12 h-12 text-gold mx-auto mb-10 opacity-50" />
          
          <div className="h-[200px] md:h-[150px] flex items-center justify-center relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="absolute w-full"
              >
                <p className="text-xl md:text-3xl font-serif font-light leading-relaxed mb-8">
                  "{testimonials[currentIndex].text}"
                </p>
                <div>
                  <h4 className="text-gold tracking-widest uppercase text-sm mb-1">{testimonials[currentIndex].author}</h4>
                  <p className="text-gray-400 text-xs tracking-wider">{testimonials[currentIndex].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center items-center space-x-8 mt-16">
            <button onClick={prev} className="p-2 text-gray-400 hover:text-gold transition-colors">
              <ChevronLeft className="w-6 h-6" />
            </button>
            <div className="flex space-x-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentIndex ? 'bg-gold w-6' : 'bg-gray-600'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className="p-2 text-gray-400 hover:text-gold transition-colors">
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
