import React from 'react';

const services = [
  { id: 1, title: 'Kunci Rumah', desc: 'Duplikat & buka pintu terkunci.', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { id: 2, title: 'Kunci Motor', desc: 'Duplikat kunci segala tipe motor.', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  { id: 3, title: 'Remote Original', desc: 'Mobil & Motor (Ganti/Duplikat).', icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z' },
  { id: 4, title: 'Sistem Keyless', desc: 'Setup & perbaikan keyless error.', icon: 'M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z' },
  { id: 5, title: 'Smartkey', desc: 'Duplikat smartkey hilang total.', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
  { id: 6, title: 'Immobilizer', desc: 'Program ulang chip immobilizer.', icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' },
  { id: 7, title: 'Ganti Baterai', desc: 'Baterai remote original.', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  { id: 8, title: 'Layanan Panggilan', desc: 'Teknisi datang 24 Jam.', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' }
];

const Services = () => {
  return (
    <section id="services" className="section-padding bg-zinc-50 relative">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full font-bold text-sm tracking-widest uppercase mb-4">Layanan Andalan</div>
          <h2 className="heading-lg text-zinc-950 mb-6 uppercase">Solusi Kunci <br/> Segala Kendaraan</h2>
          <p className="text-zinc-600 text-lg">
            Kami menghadirkan solusi tercepat dengan peralatan modern untuk segala kendala kunci Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div key={service.id} className="group bg-white p-8 rounded-2xl border border-zinc-200 hover:border-primary/50 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 bg-zinc-100 text-zinc-900 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-zinc-900 mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-zinc-500 line-clamp-2">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <a href="tel:081339424336" className="btn-primary text-lg">
              Konsultasi Kendala Anda (Gratis)
            </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
