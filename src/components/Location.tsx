import { ExternalLink, MapPinned, Navigation } from 'lucide-react';

export default function Location() {
  const googleMapsUrl = 'https://maps.app.goo.gl/s6nXMyt3vBebqHo29';

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-red-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-red-600/10 rounded-full blur-3xl"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
            <Navigation className="w-6 h-6 text-red-500 animate-pulse" />
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-red-500 to-white bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(239,68,68,0.3)]">
            Ubicación
          </h2>
          
          <p className="text-white/60 max-w-2xl mx-auto">
            Encúentranos en el mejor lugar de la ciudad
          </p>
        </div>

        <div className="relative group">
          {/* Animated Glow Border */}
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600 via-red-500 to-red-600 rounded-3xl blur-lg opacity-30 group-hover:opacity-60 transition duration-500 animate-pulse"></div>

          <div className="relative bg-gradient-to-br from-red-950/20 to-black border border-red-600/30 rounded-3xl overflow-hidden shadow-2xl">
            {/* Map Container */}
            <div className="aspect-video w-full relative overflow-hidden">
              {/* Top Gradient Overlay */}
              <div className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-black/50 to-transparent z-10 pointer-events-none"></div>
              
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.8847634796476!2d-66.15695932392614!3d-17.38183848359795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x93e3750028b3a16b%3A0xfcf6c0834e5557a8!2sBlack%20Padel%20Cochabamba!5e0!3m2!1ses!2sbo!4v1735866000000!5m2!1ses!2sbo"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[0.7] hover:grayscale-0 transition-all duration-700 brightness-90 hover:brightness-100"
              ></iframe>
              
              {/* Bottom Gradient Overlay */}
              <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none"></div>
            </div>

            {/* Info Section */}
            <div className="p-8 bg-gradient-to-t from-red-950/30 to-transparent">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                {/* Location Info */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-red-600/30 to-red-600/10 rounded-xl shadow-lg">
                    <MapPinned className="w-7 h-7 text-red-500" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50 uppercase tracking-wider">Nos vemos en</p>
                    <p className="text-2xl font-bold bg-gradient-to-r from-white to-red-400 bg-clip-text text-transparent">Black Padel</p>
                  </div>
                </div>
                
                {/* CTA Button */}
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn relative px-8 py-4 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-600 border border-red-600/50 hover:border-red-400 rounded-xl transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:shadow-[0_0_35px_rgba(239,68,68,0.6)] overflow-hidden"
                >
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
                  
                  <span className="relative flex items-center gap-3 font-bold text-white">
                    <MapPinned className="w-5 h-5" />
                    Abrir en Google Maps
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
