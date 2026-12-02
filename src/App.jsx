import React from 'react';
import NeuralCosmos from './components/NeuralCosmos';
import CursorGlow from './components/CursorGlow';
import CommandPalette from './components/CommandPalette';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DahaXUISpotlight from './components/DahaXUISpotlight';
import About from './components/About';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';

function App() {
  return (
    <div className="app">
      <NeuralCosmos />
      <CursorGlow />
      <CommandPalette />
      <Navbar />
      <main className="portfolio-content">
        <Hero />
        <DahaXUISpotlight />
        <About />
        <Projects />
        <Blog />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <AIAssistant />
    </div>
  );
}

export default App;
