import { Sparkles, PartyPopper, Cake } from 'lucide-react';

interface HeroProps {
  onCTAClick: () => void;
}

export default function Hero({ onCTAClick }: HeroProps) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-radial from-red-950/20 via-black to-black"></div>
      
      {/* Animated Particles */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-2 h-2 bg-red-500 rounded-full animate-sparkle" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-red-400 rounded-full animate-sparkle" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-red-500 rounded-full animate-sparkle" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-red-400 rounded-full animate-sparkle" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute bottom-1/4 right-10 w-1 h-1 bg-red-500 rounded-full animate-sparkle" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-1.5 h-1.5 bg-red-400 rounded-full animate-sparkle" style={{ animationDelay: '0.7s' }}></div>
      </div>

      {/* Rotating Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96">
        <div className="absolute inset-0 bg-gradient-to-r from-red-600/20 via-transparent to-red-600/20 rounded-full blur-3xl animate-rotate-slow"></div>
      </div>

      <div className="relative z-10 text-center space-y-8 max-w-4xl mx-auto">
        {/* Badge with icons */}
        <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-red-600/10 border border-red-600/30 rounded-full backdrop-blur-sm animate-pulse-glow">
          <PartyPopper className="w-4 h-4 text-red-500" />
          <span className="text-red-500 text-sm font-medium tracking-wider">siuuuuuuu</span>
          <Sparkles className="w-4 h-4 text-red-500" />
        </div>

        {/* Main Title with enhanced effects */}
        <div className="space-y-6">
          <div className="relative">
            {/* Background Number Shadow */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-9xl md:text-[12rem] lg:text-[16rem] font-black text-red-600/10 blur-xl">21</span>
            </div>
            
            <h1 className="relative text-9xl md:text-[12rem] lg:text-[16rem] font-black tracking-tighter leading-none">
              <span className="inline-block animate-glow bg-gradient-to-r from-white via-red-500 to-white bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(239,68,68,0.5)]">
                21
              </span>
            </h1>
            
            {/* Floating Icons */}
            <div className="absolute -top-8 -right-8 animate-float" style={{ animationDelay: '0s' }}>
              <Cake className="w-12 h-12 text-red-500 opacity-40" />
            </div>
            <div className="absolute -bottom-8 -left-8 animate-float" style={{ animationDelay: '1s' }}>
              <PartyPopper className="w-12 h-12 text-red-500 opacity-40" />
            </div>
          </div>
          
          <div className="space-y-3">
            <p className="text-lg md:text-xl font-bold text-red-400 uppercase tracking-[0.3em]">
             Roro's Birthday!
            </p>
            <p className="text-2xl md:text-4xl font-bold text-white/90 animate-fade-in">
              <span className="bg-gradient-to-r from-white via-red-100 to-white bg-clip-text text-transparent">
                Estás invitado a mi cumpleaños
              </span>
            </p>
          </div>
        </div>

        {/* Event Details with better styling */}
        <div className="space-y-3 text-white/70 p-6 rounded-2xl bg-gradient-to-b from-red-950/10 to-transparent backdrop-blur-sm border border-red-600/10">
          <p className="text-xl md:text-2xl font-medium">
            <span className="text-red-500 font-bold text-2xl md:text-3xl drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]">Black Padel</span>
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
            <p className="text-lg md:text-xl font-medium text-white/80">
              Domingo 4 de Enero • 4:00 PM
            </p>
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
          </div>
        </div>

        {/* Enhanced CTA Button */}
        <button
          onClick={onCTAClick}
          className="group relative px-10 py-5 bg-gradient-to-r from-red-600 via-red-500 to-red-600 hover:from-red-500 hover:via-red-600 hover:to-red-500 text-white font-bold text-lg rounded-xl transition-all duration-300 hover:scale-110 shadow-[0_0_30px_rgba(239,68,68,0.5)] hover:shadow-[0_0_50px_rgba(239,68,68,0.8)] overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            Confirmar Asistencia
            <Sparkles className="w-5 h-5" />
          </span>
          <div className="absolute inset-0 bg-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-shimmer"></div>
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-red-500/50 rounded-full flex items-start justify-center p-2 shadow-[0_0_20px_rgba(239,68,68,0.3)]">
          <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
