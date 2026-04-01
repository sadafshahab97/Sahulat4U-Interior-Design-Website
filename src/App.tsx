import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-offwhite selection:bg-gold selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Gallery />
        <Services />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
