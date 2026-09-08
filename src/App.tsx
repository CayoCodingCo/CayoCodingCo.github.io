import { LangProvider } from '@/i18n/LangContext';
import { NavBar } from '@/components/NavBar';
import { Hero } from '@/sections/Hero';
import { Capabilities } from '@/sections/Capabilities';
import { Process } from '@/sections/Process';
import { Work } from '@/sections/Work';
import { Services } from '@/sections/Services';
import { About } from '@/sections/About';
import { Contact } from '@/sections/Contact';
import { Footer } from '@/sections/Footer';

function App() {
  return (
    <LangProvider>
      <div className="min-h-screen bg-void text-ink antialiased">
        <NavBar />
        <main>
          <Hero />
          <Capabilities />
          <Process />
          <Work />
          <Services />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </LangProvider>
  );
}

export default App;
