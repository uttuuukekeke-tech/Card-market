/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { CardList } from './components/CardList';
import { Footer } from './components/Footer';
import { PaymentModal } from './components/PaymentModal';
import { Login } from './components/Login';
import { Contact } from './components/Contact';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState<any>(null);
  const [currentView, setCurrentView] = useState<'home' | 'about' | 'contact'>('home');

  const handleBuy = (card: any) => {
    setSelectedCard(card);
    setModalOpen(true);
  };

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen bg-[#121621] text-white font-sans selection:bg-[#ff7e1d]/30 flex flex-col">
      <Header currentView={currentView} onViewChange={setCurrentView} />
      <main className="flex-grow">
        {currentView === 'home' && (
          <>
            <Hero />
            <CardList onBuy={handleBuy} />
          </>
        )}
        {currentView === 'about' && <About />}
        {currentView === 'contact' && <Contact />}
      </main>
      <Footer onViewChange={setCurrentView} />
      <PaymentModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        card={selectedCard}
      />
    </div>
  );
}


