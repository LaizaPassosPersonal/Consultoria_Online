
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyChoose from './components/WhyChoose';
import Results from './components/Results';
import Pricing from './components/Pricing';
import Assistant from './components/Assistant';
import Footer from './components/Footer';

const App: React.FC = () => {
  // Simple intersection observer for reveal animations
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main>
        <div className="reveal opacity-0 translate-y-10 transition-all duration-1000 ease-out">
          <Hero />
        </div>

        <div className="reveal opacity-0 translate-y-10 transition-all duration-1000 ease-out delay-75">
          <WhyChoose />
        </div>
        
        <div className="reveal opacity-0 translate-y-10 transition-all duration-1000 ease-out delay-150">
          <Results />
        </div>
        
        <div className="reveal opacity-0 translate-y-10 transition-all duration-1000 ease-out delay-75">
          <Pricing />
        </div>

        {/* CTA Banner */}
        <section className="bg-brand-primary py-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-full bg-white/10 -skew-x-12 transform translate-x-20"></div>
          <div className="container mx-auto px-6 text-center text-white relative z-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 italic">Últimas vagas para este mês! Garanta seu acompanhamento agora.</h2>
            <a 
              href="https://wa.me/5583999436318" 
              target="_blank" 
              className="inline-block bg-white text-brand-primary px-10 py-4 rounded-full font-extrabold text-lg hover:bg-brand-dark hover:text-white transition-all transform hover:scale-105 shadow-xl"
            >
              Consultar Disponibilidade
            </a>
          </div>
        </section>

        <div className="reveal opacity-0 translate-y-10 transition-all duration-1000 ease-out">
          <Assistant />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
