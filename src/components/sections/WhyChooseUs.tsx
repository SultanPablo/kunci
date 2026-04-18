import React from 'react';

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-zinc-950 text-white relative">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block bg-zinc-800 text-zinc-300 px-4 py-1.5 rounded-full font-bold text-sm tracking-widest uppercase mb-6">Nilai Plus Kami</div>
          <h2 className="heading-lg mb-8 text-white">Garansi Aman, <br/><span className="text-primary">Harga Transparan.</span></h2>
          
          <p className="text-zinc-400 text-lg mb-10 leading-relaxed mx-auto max-w-2xl">
            Ratusan pelanggan di Kupang mempercayakan keamanan kendaraannya kepada kami. Bukan sekadar janji, ini komitmen kami:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
            {[
              { title: 'Super Cepat', desc: 'Respon dalam hitungan detik, pengerjaan < 15 menit.' },
              { title: 'Harga Jujur', desc: 'Tanpa biaya tersembunyi. Lebih murah dari dealer resmi.' },
              { title: 'Profesional', desc: 'Teknisi bersertifikat, alat modern, tanpa merusak pintu.' },
              { title: 'Bergaransi', desc: 'Setiap duplikat dan program immobilizer dijamin berfungsi 100%.' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-4 bg-zinc-900/50 p-6 rounded-3xl border border-zinc-800">
                <div className="bg-primary/20 text-primary w-12 h-12 rounded-full flex items-center justify-center shrink-0 mb-2">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
