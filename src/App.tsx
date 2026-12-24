import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Marquee } from '@/components/Marquee';
import { Hero } from '@/sections/Hero';
import { WhyAxizon } from '@/sections/WhyAxizon';
import { Services } from '@/sections/Services';
import { Portfolio } from '@/sections/Portfolio';
import { Pricing } from '@/sections/Pricing';
import { Process } from '@/sections/Process';
import { About } from '@/sections/About';
import { FAQ } from '@/sections/FAQ';
import { FinalCTA } from '@/sections/FinalCTA';
import { Contact } from '@/sections/Contact';

export default function App() {
  return (
    <div className="min-h-screen bg-black font-body text-white antialiased">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <WhyAxizon />
        <Services />
        <Portfolio />
        <Pricing />
        <Process />
        <About />
        <FAQ />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
