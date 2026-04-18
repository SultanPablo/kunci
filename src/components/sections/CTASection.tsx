import React from 'react';

const CTASection = () => {
  return (
    <section className="bg-primary pt-24 pb-28 px-6 text-center">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter leading-none">
          Jangan Panik, <br className="hidden sm:block" /> Kami Siap Meluncur!
        </h2>
        <p className="text-white/80 text-xl md:text-2xl font-medium mb-12 max-w-2xl mx-auto">
          Terkunci di luar? Kunci mobil hilang? Teknisi kami standby 24 jam untuk melayani kawasan Kupang.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          {/* Buttons removed per user request */}
        </div>
      </div>
    </section>
  );
};

export default CTASection;
