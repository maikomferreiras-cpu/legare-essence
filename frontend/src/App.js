import React from 'react';
import './App.css';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Collection from './components/Collection';
import Footer from './components/Footer';
import WhatsAppFlutuante from './components/WhatsAppFlutuante';

// O site é só um catálogo: cada perfume leva direto para o WhatsApp.
function App() {
  return (
    <div className="App">
      <Navigation />
      <Hero />
      <Collection />
      <Footer />
      <WhatsAppFlutuante />
    </div>
  );
}

export default App;
