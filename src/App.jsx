import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import ContactModal from './components/ContactModal';
import Preloader from './components/Preloader';
import Home from './pages/Home';
import Artists from './pages/Artists';
import Venues from './pages/Venues';
import Gigs from './pages/Gigs';

function App() {
  const [isModalOpen, setModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial load
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <div className="app-container">
      <AnimatePresence>
        {isLoading && <Preloader key="preloader" />}
      </AnimatePresence>

      <div className="grain-overlay"></div>
      <Navbar onJoinClick={openModal} />

      <main>
        <Routes>
          <Route path="/" element={<Home onJoinClick={openModal} />} />
          <Route path="/artists" element={<Artists />} />
          <Route path="/venues" element={<Venues />} />
          <Route path="/gigs" element={<Gigs />} />
        </Routes>
      </main>

      <ContactModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}

export default App;
