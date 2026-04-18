import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-[100vh] flex items-center pt-20 overflow-hidden bg-zinc-950">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1622322062602-0c9f809d3167?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}
        />
        {/* Dark Red to Black Gradient Overlay for high contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-primary/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10 py-12 md:py-24">
        <div className="max-w-4xl">
          
          <div className="inline-flex items-center space-x-2 bg-primary/20 border border-primary/50 text-white px-5 py-2 rounded-full mb-8 animate-fade-in backdrop-blur-sm">
            <span className="relative flex h-3 w-3 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
            </span>
            <span className="text-sm font-bold tracking-widest uppercase">Panggilan 24 Jam - Kota Kupang</span>
          </div>

          <h1 className="heading-xl text-white mb-6 animate-fade-in delay-100">
            AHLI KUNCI <span className="text-primary group relative inline-block">
              TERBAIK
              <svg className="absolute w-full h-4 -bottom-1 left-0 text-primary opacity-50" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none"/></svg>
            </span> & TERCEPAT DI KUPANG
          </h1>
          
          <p className="text-zinc-300 text-xl md:text-2xl max-w-2xl mb-12 leading-snug font-medium animate-fade-in delay-200 border-l-4 border-primary pl-6">
            Layanan spesialis 24 jam untuk segala jenis kunci panggilan rumah, motor, immobilizer, dan smartkey mobil.
          </p>

          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16 animate-fade-in delay-300">
            {/* Primary CTA (WhatsApp style) */}
            <a href="https://wa.me/6281339424336" target="_blank" rel="noopener noreferrer" className="btn-accent w-full sm:w-auto text-xl px-12 py-5 text-zinc-950 font-black shadow-2xl shadow-accent/20">
              <svg className="h-6 w-6 mr-3" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
              Chat WhatsApp
            </a>
            {/* Secondary CTA (Phone) */}
            <a href="tel:081339424336" className="btn-primary w-full sm:w-auto text-xl px-12 py-5 border-2 border-primary hover:bg-transparent hover:text-primary shadow-none">
              <svg className="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              Telepon
            </a>
          </div>

          {/* Trust Badges - Horizontal List */}
          <div className="flex flex-wrap items-center gap-4 md:gap-8 animate-fade-in delay-300">
            {[
              { icon: 'M13 10V3L4 14h7v7l9-11h-7z', text: 'Cepat < 15 Menit' },
              { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', text: 'Berpengalaman' },
              { icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z', text: 'Panggilan 24 Jam' }
            ].map((badge, i) => (
              <div key={i} className="flex items-center space-x-2 bg-zinc-900/80 p-3 rounded-xl border border-zinc-800 backdrop-blur-sm">
                <div className="bg-primary/20 p-1.5 rounded-md text-primary">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d={badge.icon} /></svg>
                </div>
                <span className="text-white font-bold text-sm">{badge.text}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
