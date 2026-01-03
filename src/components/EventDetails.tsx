import { Calendar, Clock, MapPin, Gift } from 'lucide-react';

export default function EventDetails() {
  const details = [
    {
      icon: Calendar,
      label: 'Fecha',
      value: 'Domingo 4 de Enero',
      color: 'from-red-500 to-orange-500',
    },
    {
      icon: Clock,
      label: 'Hora',
      value: '4:00 PM',
      color: 'from-red-500 to-pink-500',
    },
    {
      icon: MapPin,
      label: 'Lugar',
      value: 'Black Padel',
      color: 'from-red-500 to-rose-500',
    },
  ];

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-red-600/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 left-10 w-40 h-40 bg-red-600/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
            <Gift className="w-6 h-6 text-red-500 animate-pulse" />
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-red-500 to-white bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(239,68,68,0.3)]">
            Detalles del Evento
          </h2>
          
          <p className="text-white/60 max-w-2xl mx-auto">
            Todo lo que necesitas saber para no perderte la celebración
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {details.map((detail, index) => {
            const Icon = detail.icon;
            return (
              <div
                key={index}
                className="group relative"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Animated Border */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-red-800 rounded-2xl opacity-20 group-hover:opacity-40 blur transition-all duration-300 group-hover:blur-md"></div>
                
                {/* Card Content */}
                <div className="relative p-8 bg-gradient-to-br from-red-950/30 via-black to-black border border-red-600/20 rounded-2xl hover:border-red-600/50 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(239,68,68,0.25)] overflow-hidden">
                  {/* Background Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

                  <div className="relative z-10 text-center space-y-5">
                    {/* Icon Container */}
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-600/20 to-red-600/5 rounded-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg group-hover:shadow-red-500/50">
                      <Icon className="w-10 h-10 text-red-500 group-hover:text-red-400 transition-colors duration-300" />
                    </div>
                    
                    <div>
                      <p className="text-xs text-white/50 uppercase tracking-widest font-bold mb-2">
                        {detail.label}
                      </p>
                      <p className="text-xl md:text-2xl font-bold text-white">
                        {detail.value}
                      </p>
                    </div>
                    
                    {/* Bottom Accent */}
                    <div className="pt-4">
                      <div className="w-16 h-1 mx-auto bg-gradient-to-r from-transparent via-red-500 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
