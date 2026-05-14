import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import Values from '@/components/sections/Values';
import Products from '@/components/sections/Products';
import Stats from '@/components/sections/Stats';
import Partners from '@/components/sections/Partners';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

export default function Page() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Values />
      <Products />
      <Stats />
      <Partners />
      <Contact />
      <Footer />
    </main>
  );
}
