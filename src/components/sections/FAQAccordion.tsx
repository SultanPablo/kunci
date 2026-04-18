"use client";

import React, { useState } from 'react';

const faqs = [
  {
    q: "Saya sudah di lokasi tapi tempatnya tutup, harus bagaimana?",
    a: "Langsung hubungi nomor WhatsApp darurat kami. Meskipun toko sedang tutup, teknisi kami siaga 24 jam untuk melayani panggilan."
  },
  {
    q: "Apakah bisa membuat kunci mobil yang hilang total?",
    a: "Bisa. Kami memiliki spesialisasi dalam program ulang Immobilizer dan sistem Keyless meskipun semua kunci asli telah hilang."
  },
  {
    q: "Apakah bisa teknisi datang ke rumah/jalan?",
    a: "Sangat bisa. Hubungi kami, bagikan lokasi via WhatsApp, dan teknisi kami akan meluncur dalam waktu kurang dari 15 menit. (Biaya transport menyesuaikan jarak)"
  },
  {
    q: "Berapa lama proses pengerjaan duplikat?",
    a: "Kurang dari 15 menit untuk jenis kunci mekanik standar. Untuk pemrograman chip/smartkey membutuhkan sedikit waktu ekstra untuk sinkronisasi komputer mobil."
  }
];

const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">FAQ</h2>
          <h3 className="heading-lg text-zinc-900">FAQ & Bantuan Cepat</h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className={`border-b-2 transition-all duration-300 ${openIndex === i ? 'border-primary' : 'border-zinc-100 hover:border-zinc-300'}`}>
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full text-left py-6 flex items-center justify-between focus:outline-none group"
              >
                <span className={`text-xl font-bold pr-8 transition-colors ${openIndex === i ? 'text-primary' : 'text-zinc-900 group-hover:text-primary'}`}>
                  {faq.q}
                </span>
                <span className={`transform transition-transform duration-300 shrink-0 flex items-center justify-center w-10 h-10 rounded-full ${openIndex === i ? 'rotate-180 bg-primary/10 text-primary' : 'bg-zinc-100 text-zinc-400 group-hover:bg-zinc-200'}`}>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </span>
              </button>
              <div 
                className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === i ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0 pb-0'}`}
              >
                <p className="text-zinc-500 leading-relaxed text-lg font-medium pr-12">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQAccordion;
