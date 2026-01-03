import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { CheckCircle2, Loader2, UserCheck, Send, PartyPopper, Heart } from 'lucide-react';

export default function RSVP() {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<boolean | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lastResponse, setLastResponse] = useState<boolean | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || attending === null) return;

    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('rsvps')
        .insert([{ name: name.trim(), attending }]);

      if (error) throw error;

      setLastResponse(attending);
      setSubmitted(true);
      setName('');
      setAttending(null);
    } catch (error) {
      console.error('Error submitting RSVP:', error);
      alert('Hubo un error al enviar tu confirmación. Por favor intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section id="rsvp" className="py-20 px-4 scroll-mt-20 relative overflow-hidden">
        {/* Background Celebration Effects */}
        <div className="absolute inset-0 pointer-events-none">
          {lastResponse && (
            <>
              <div className="absolute top-20 left-10 text-4xl animate-bounce" style={{ animationDelay: '0s' }}>🎉</div>
              <div className="absolute top-32 right-16 text-3xl animate-bounce" style={{ animationDelay: '0.3s' }}>🎊</div>
              <div className="absolute bottom-40 left-20 text-3xl animate-bounce" style={{ animationDelay: '0.6s' }}>✨</div>
              <div className="absolute bottom-32 right-24 text-4xl animate-bounce" style={{ animationDelay: '0.9s' }}>🎈</div>
            </>
          )}
        </div>
        
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="relative group">
            {/* Animated Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-red-600 via-red-500 to-red-600 rounded-3xl blur-xl opacity-30 animate-pulse"></div>

            <div className="relative bg-gradient-to-br from-red-950/50 via-black to-red-950/30 border border-red-600/40 rounded-3xl p-12 text-center space-y-8 overflow-hidden">
              {/* Background Decorations */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-red-600/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-red-600/10 rounded-full blur-3xl"></div>
              
              {/* Show Image if not attending */}
              {!lastResponse && (
                <div className="relative mb-6">
                  <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-red-800 rounded-2xl blur opacity-25"></div>
                  <div className="relative overflow-hidden rounded-2xl border border-red-600/30 bg-black/50">
                    <img 
                      src="https://obrsjuqzmllnfmldlgby.supabase.co/storage/v1/object/public/Rodrigo/WhatsApp%20Image%202026-01-02%20at%2011.38.21%20PM.jpeg"
                      alt="Sad"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </div>
              )}
              
              {/* Show Image if attending */}
              {lastResponse && (
                <div className="relative mb-6">
                  <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-red-800 rounded-2xl blur opacity-25"></div>
                  <div className="relative overflow-hidden rounded-2xl border border-red-600/30 bg-black/50">
                    <img 
                      src="https://obrsjuqzmllnfmldlgby.supabase.co/storage/v1/object/public/Rodrigo/WhatsApp%20Image%202026-01-02%20at%2011.42.55%20PM.jpeg"
                      alt="Happy"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                </div>
              )}

              {/* Message */}
              <div className="space-y-3 relative">
                <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-red-400 to-white bg-clip-text text-transparent">
                  {lastResponse ? '¡Confirmado! 🎉' : 'Gracias por responder'}
                </h3>
                <p className="text-white/70 text-lg md:text-xl max-w-md mx-auto">
                  {lastResponse
                    ? 'Nos vemos el domingo en Black Padel. ¡Será épico!'
                    : 'Lamentamos que no puedas asistir. Te extrañaremos.'}
                </p>
                
                {lastResponse && (
                  <div className="pt-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-600/20 border border-red-600/30 rounded-full">
                      <span className="text-sm text-red-400">4 de Enero • 4:00 PM</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Button */}
              <button
                onClick={() => {
                  setSubmitted(false);
                  setAttending(null);
                }}
                className="relative group/btn px-6 py-3 bg-red-600/20 hover:bg-red-600/30 border border-red-600/40 hover:border-red-600/60 rounded-xl text-red-400 hover:text-red-300 font-medium transition-all duration-300 hover:scale-105 overflow-hidden"
              >
                <span className="relative z-10">Enviar otra confirmación</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="rsvp" className="py-20 px-4 scroll-mt-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-red-600/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-red-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
            <UserCheck className="w-6 h-6 text-red-500 animate-pulse" />
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-red-500 to-white bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(239,68,68,0.3)]">
            Confirma tu Asistencia
          </h2>
          
          <p className="text-white/60 text-lg max-w-md mx-auto">
            Hazme saber si vas a estar presente en esta celebración
          </p>
        </div>

        <div className="relative group">
          {/* Animated Border Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600 via-red-500 to-red-600 rounded-3xl blur-lg opacity-30 group-hover:opacity-50 transition duration-500"></div>

          <div className="relative bg-gradient-to-br from-red-950/40 via-black to-red-950/20 border border-red-600/30 rounded-3xl p-8 md:p-10 overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-red-600/5 rounded-full blur-2xl"></div>
            
            <form onSubmit={handleSubmit} className="relative space-y-8">
              {/* Name Input */}
              <div className="space-y-3">
                <label htmlFor="name" className="block text-sm font-bold text-white/80 uppercase tracking-wider">
                  Tu nombre
                </label>
                <div className="relative group/input">
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Escribe tu nombre aquí..."
                    className="w-full px-5 py-4 bg-black/50 border border-red-600/30 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/30 transition-all duration-300 hover:border-red-600/50"
                    required
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-600/0 via-red-600/5 to-red-600/0 opacity-0 group-focus-within/input:opacity-100 transition-opacity pointer-events-none"></div>
                </div>
              </div>

              {/* Attendance Selection */}
              <div className="space-y-4">
                <label className="block text-sm font-bold text-white/80 uppercase tracking-wider">
                  ¿Asistirás?
                </label>
                <div className="grid grid-cols-2 gap-4">
                  {/* Yes Button */}
                  <button
                    type="button"
                    onClick={() => setAttending(true)}
                    className={`relative px-6 py-5 rounded-xl font-bold transition-all duration-300 overflow-hidden group/btn ${
                      attending === true
                        ? 'bg-gradient-to-br from-red-600 to-red-700 text-white shadow-[0_0_30px_rgba(239,68,68,0.6)] scale-105 border-2 border-red-400'
                        : 'bg-black/50 border-2 border-red-600/30 text-white/70 hover:border-red-600/60 hover:text-white'
                    }`}
                  >
                    <span className="relative z-10 flex flex-col items-center gap-2">
                      <PartyPopper className="w-6 h-6" />
                      <span>Sí, ahí estaré</span>
                    </span>
                    {attending !== true && (
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-600/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
                    )}
                  </button>
                  
                  {/* No Button */}
                  <button
                    type="button"
                    onClick={() => setAttending(false)}
                    className={`relative px-6 py-5 rounded-xl font-bold transition-all duration-300 overflow-hidden group/btn ${
                      attending === false
                        ? 'bg-white/10 text-white border-2 border-white/40 scale-105 shadow-lg'
                        : 'bg-black/50 border-2 border-red-600/30 text-white/70 hover:border-red-600/60 hover:text-white'
                    }`}
                  >
                    <span className="relative z-10 flex flex-col items-center gap-2">
                      <Heart className="w-6 h-6" />
                      <span>No podré asistir</span>
                    </span>
                    {attending !== false && (
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
                    )}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!name.trim() || attending === null || isSubmitting}
                className="relative w-full px-8 py-5 bg-gradient-to-r from-red-600 via-red-500 to-red-600 hover:from-red-500 hover:via-red-600 hover:to-red-500 disabled:from-red-950/50 disabled:via-red-950/50 disabled:to-red-950/50 disabled:cursor-not-allowed text-white font-bold text-lg rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(239,68,68,0.7)] disabled:hover:scale-100 disabled:hover:shadow-none shadow-[0_0_20px_rgba(239,68,68,0.4)] overflow-hidden group/submit"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      <span>Enviando...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Enviar Confirmación</span>
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </span>
                {!isSubmitting && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/submit:translate-x-full transition-transform duration-700"></div>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
