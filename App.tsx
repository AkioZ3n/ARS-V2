import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { Services } from './components/Services';
import { Industries } from './components/Industries';
import { WhyUs } from './components/WhyUs';
import { GlobalDelivery } from './components/GlobalDelivery';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col w-full bg-background text-primary selection:bg-accent/30 selection:text-white">
      <Header />
      <main className="flex-grow">
        <Hero />
        <TrustStrip />
        <Services />
        <Industries />
        <WhyUs />
        <GlobalDelivery />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;