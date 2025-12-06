import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import UseCases from './components/UseCases';
import Benefits from './components/Benefits';
import Pricing from './components/Pricing';
import About from './components/About';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 selection:bg-blue-100 selection:text-blue-900">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <UseCases />
        <Benefits />
        <Pricing />
        <About />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;