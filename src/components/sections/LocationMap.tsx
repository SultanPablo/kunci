import React from 'react';

const locations = [
  {
    title: 'Waktu Pagi - Sore',
    time: '09.00 - 17.00 WITA',
    address: 'Depan Ferrari Variasi Kupang',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=-10.165550968727151,123.6073040689499',
    badge: 'WORKSHOP',
    icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
    color: 'from-primary to-red-700'
  },
  {
    title: 'Waktu Sore - Malam',
    time: 'Setelah Pukul 17.00 WITA',
    address: 'Rumah (Belakang Pasar Oebobo)',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=-10.159427349679484,123.60764182113076',
    badge: 'STANDBY',
    icon: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z',
    color: 'from-zinc-800 to-zinc-950'
  }
];

const LocationMap = () => {
  return (
    <section id="location" className="section-padding bg-white">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full font-bold text-sm tracking-widest uppercase mb-4">Buka Setiap Hari</div>
          <h2 className="heading-lg text-zinc-950 mb-4">Lokasi & Jam Operasional</h2>
          <p className="text-zinc-500 text-lg">Temukan kami di Kota Kupang — siap melayani panggilan 24 jam.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          {locations.map((loc, i) => (
            <div key={i} className="relative group overflow-hidden rounded-3xl border border-zinc-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
              {/* Gradient Header */}
              <div className={`bg-gradient-to-r ${loc.color} p-6 text-white text-center`}>
                <div className="flex items-center justify-center mb-3">
                  <svg className="h-6 w-6 mr-2 opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={loc.icon} /></svg>
                  <span className="text-xs font-black tracking-[0.2em] uppercase">{loc.badge}</span>
                </div>
                <div className="text-3xl font-black tracking-tight">{loc.time}</div>
              </div>

              {/* Card Body */}
              <div className="bg-white p-8 text-center">
                <h4 className="text-lg font-bold text-zinc-900 mb-2">{loc.title}</h4>
                <p className="text-zinc-500 text-sm leading-relaxed mb-8">{loc.address}</p>
                
                <a 
                  href={loc.mapLink} 
                  target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full bg-zinc-950 text-white font-bold py-4 rounded-2xl hover:bg-primary transition-all text-xs uppercase tracking-wider shadow-lg hover:shadow-primary/30"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  Buka Maps
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Compact Map */}
        <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden border border-zinc-200 shadow-lg h-[300px]">
          <iframe 
            src="https://maps.google.com/maps?q=-10.165550968727151,123.6073040689499&z=15&output=embed" 
            className="w-full h-full border-0" 
            allowFullScreen={true} 
            loading="lazy"
            title="Lokasi Ahli Kunci Kupang"
          />
        </div>
      </div>
    </section>
  );
};

export default LocationMap;
