import { useState } from 'react';
import Hero from './components/Hero';
import EventDetails from './components/EventDetails';
import Location from './components/Location';
import RSVP from './components/RSVP';
import Footer from './components/Footer';

function App() {
  const [showRSVP, setShowRSVP] = useState(false);

  const scrollToRSVP = () => {
    setShowRSVP(true);
    setTimeout(() => {
      document.getElementById('rsvp')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative">
      {/* Background Image */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-black/70 z-10"></div>
        <img 
          src="https://obrsjuqzmllnfmldlgby.supabase.co/storage/v1/object/public/Rodrigo/WhatsApp%20Image%202026-01-02%20at%2011.48.50%20PM.jpeg"
          alt="Background"
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Enhanced Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-[5]">
        {/* Multiple Animated Glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-red-500/15 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-red-600/20 rounded-full blur-[130px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '3s' }}></div>
        
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `
            linear-gradient(rgba(239, 68, 68, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(239, 68, 68, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }}></div>
        
        {/* Vignette Effect */}
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black opacity-60"></div>
      </div>

      <div className="relative z-10">
        <Hero onCTAClick={scrollToRSVP} />
        <EventDetails />
        <Location />
        {showRSVP && <RSVP />}
        <Footer />
      </div>
    </div>
  );
}

export default App;
