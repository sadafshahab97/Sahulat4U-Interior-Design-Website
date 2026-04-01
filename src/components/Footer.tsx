import FadeInUp from './FadeInUp';
import { MapPin, Phone, Mail, Instagram, Facebook, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-white pt-24 pb-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
          
          {/* Contact Info */}
          <FadeInUp>
            <h2 className="text-4xl font-serif text-charcoal mb-8">Let's Discuss Your Project</h2>
            <p className="text-gray-500 font-light mb-12 max-w-md">
              Ready to transform your space? Contact our design studio in Karachi to schedule a private consultation.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-charcoal font-medium mb-1">Studio</h4>
                  <a 
                    href="https://maps.google.com/?q=Zamzama+Commercial+Area,+Karachi" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-500 font-light hover:text-gold transition-colors"
                  >
                    Zamzama Commercial Area<br />Clifton, Karachi, Pakistan
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Phone className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-charcoal font-medium mb-1">Phone</h4>
                  <a href="tel:+923001234567" className="text-gray-500 font-light hover:text-gold transition-colors">
                    +92 300 123 4567
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <Mail className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-charcoal font-medium mb-1">Email</h4>
                  <a href="mailto:inquiry@sahulat4u.com" className="text-gray-500 font-light hover:text-gold transition-colors">
                    inquiry@sahulat4u.com
                  </a>
                </div>
              </div>
            </div>
          </FadeInUp>

          {/* Inquiry Form */}
          <FadeInUp delay={0.2}>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full border-b border-gray-300 py-2 bg-transparent focus:outline-none focus:border-gold transition-colors"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full border-b border-gray-300 py-2 bg-transparent focus:outline-none focus:border-gold transition-colors"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="service" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Service of Interest</label>
                <select 
                  id="service" 
                  className="w-full border-b border-gray-300 py-2 bg-transparent focus:outline-none focus:border-gold transition-colors text-gray-600"
                >
                  <option>Architectural Planning</option>
                  <option>Luxury Decor</option>
                  <option>Renovation</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full border-b border-gray-300 py-2 bg-transparent focus:outline-none focus:border-gold transition-colors resize-none"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="bg-charcoal text-white px-8 py-4 text-sm tracking-widest uppercase hover:bg-gold transition-colors duration-300 w-full md:w-auto"
              >
                Send Inquiry
              </button>
            </form>
          </FadeInUp>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-100">
          <div className="text-2xl font-serif font-semibold tracking-wider text-charcoal mb-4 md:mb-0">
            SAHULAT<span className="text-gold">4U</span>
          </div>
          
          <div className="flex space-x-6 mb-4 md:mb-0">
            <a href="#" className="text-gray-400 hover:text-gold transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-gray-400 hover:text-gold transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
          
          <p className="text-gray-400 text-xs tracking-wider">
            &copy; {new Date().getFullYear()} Sahulat4u Interior Design. All rights reserved.
          </p>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/923001234567" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform z-50 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </footer>
  );
}
