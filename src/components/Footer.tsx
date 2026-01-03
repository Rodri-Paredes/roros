import { Heart, Flame, PartyPopper } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative py-16 px-4 border-t border-red-600/20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-red-950/10 to-transparent"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto text-center space-y-6">
        {/* Main Message */}
        <div className="space-y-2">
          <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-red-400 to-white bg-clip-text text-transparent">
            Nos vemos en la cancha
          </p>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-transparent via-red-500 to-transparent rounded-full"></div>
        </div>
        
        {/* Icons */}
        <div className="flex items-center justify-center gap-4">
          <div className="animate-pulse">
            <Heart className="w-6 h-6 text-red-500 fill-red-500" />
          </div>
          <div className="animate-pulse" style={{ animationDelay: '0.3s' }}>
            <Flame className="w-6 h-6 text-red-500" />
          </div>
          <div className="animate-pulse" style={{ animationDelay: '0.6s' }}>
            <PartyPopper className="w-6 h-6 text-red-500" />
          </div>
        </div>
        
        {/* Event Info */}
        <div className="space-y-2">
          <p className="text-red-500 font-bold text-lg">
            Black Padel
          </p>
          <p className="text-white/50 text-sm">
            Domingo 4 de Enero • 4:00 PM
          </p>
        </div>
        
        {/* Decorative Line */}
        <div className="pt-6">
          <div className="flex items-center justify-center gap-2 text-white/20">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-red-500/30"></div>
            <span className="text-2xl">🎂</span>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-red-500/30"></div>
          </div>
        </div>
      </div>
    </footer>
  );
}
