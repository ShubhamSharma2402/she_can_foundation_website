import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingBlobs from './components/FloatingBlobs';
import LoadingScreen from './components/LoadingScreen';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import JoinUs from './pages/JoinUs';
import Contact from './pages/Contact';
import Donate from './pages/Donate';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} key="home" />;
      case 'about':
        return <About key="about" />;
      case 'programs':
        return <Programs key="programs" />;
      case 'join':
        return <JoinUs key="join" />;
      case 'contact':
        return <Contact key="contact" />;
      case 'donate':
        return <Donate key="donate" />;
      default:
        return <Home setCurrentPage={setCurrentPage} key="home" />;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden selection:bg-brand-rose/30">
      
      {/* 1. Interactive Preloader */}
      <LoadingScreen />

      {/* 2. Floating mesh gradients */}
      <FloatingBlobs />

      {/* 3. Sticky Glassmorphism Header */}
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* 4. Routed Page with exit/enter transitions */}
      <main className="flex-grow w-full">
        <AnimatePresence mode="wait">
          {renderPage()}
        </AnimatePresence>
      </main>

      {/* 5. Premium Footer Widgets */}
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
