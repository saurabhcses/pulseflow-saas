import { useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Pricing } from './components/Pricing';
import { TestimonialsAndFaq } from './components/TestimonialsAndFaq';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Navbar darkMode={darkMode} onToggleDark={() => setDarkMode((prev) => !prev)} />
      <main>
        <Hero />
        <Features />
        <Pricing />
        <TestimonialsAndFaq />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
