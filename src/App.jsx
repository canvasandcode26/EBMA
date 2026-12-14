import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DonateModal from './components/DonateModal';
import PageTransition from './components/PageTransition';

import Home from './pages/Home';
import About from './pages/About';
import OurStory from './pages/OurStory';
import Resources from './pages/Resources';
import Blog from './pages/Blog';
import GetInvolved from './pages/GetInvolved';
import Contact from './pages/Contact';

export default function App() {
  const [donateOpen, setDonateOpen] = useState(false);

  const openDonate = () => setDonateOpen(true);
  const closeDonate = () => setDonateOpen(false);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar onOpenDonate={openDonate} />

      <main style={{ flex: 1 }}>
        <PageTransition>
          <Routes>
            <Route path="/" element={<Home onOpenDonate={openDonate} />} />
            <Route path="/about" element={<About onOpenDonate={openDonate} />} />
            <Route path="/our-story" element={<OurStory onOpenDonate={openDonate} />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/get-involved" element={<GetInvolved />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </PageTransition>
      </main>

      <Footer onOpenDonate={openDonate} />
      <DonateModal isOpen={donateOpen} onClose={closeDonate} />
    </div>
  );
}
