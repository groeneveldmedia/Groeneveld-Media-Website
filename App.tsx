import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import MainOffer from './components/MainOffer';
import SubOffers from './components/SubOffers';
import Calculator from './components/Calculator';
import SocialProof from './components/SocialProof';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col w-full overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Problem />
        <MainOffer />
        <SubOffers />
        <Calculator />
        <SocialProof />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;