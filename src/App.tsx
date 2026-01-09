import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Platforms from './components/Platforms';
import SportsCarousel from './components/SportsCarousel';
import Categories from './components/Categories';
import StreamingServices from './components/StreamingServices';
import Plans from './components/Plans';
// Download removido da importação
import FAQ from './components/FAQ';
import Retention from './components/Retention';
import Footer from './components/Footer';
// WhatsAppButton removido da importação

function App() {
  return (
    <div className="min-h-screen bg-[#0E0E0E]">
      <Navbar />
      <Hero />
      <Platforms />
      <SportsCarousel />
      <Categories />
      <StreamingServices />
      <Plans />
      {/* Download removido da renderização */}
      <Retention />
      <FAQ /> {/* FAQ movido para depois de Retention */}
      <Footer />
      {/* WhatsAppButton removido da renderização */}
    </div>
  );
}

export default App;