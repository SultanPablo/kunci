import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-zinc-400 py-16 border-t border-zinc-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          <div className="md:col-span-5 space-y-6">
            <Link href="/" className="inline-block text-2xl font-black text-white tracking-tighter">
              AHLIKUNCI<span className="text-primary">.</span>
            </Link>
            <p className="text-zinc-500 leading-relaxed pr-8">
              Layanan Ahli Kunci Tercepat di Kupang. Solusi darurat 24 jam untuk segala jenis pintu, brankas, kunci motor, mobil, dan sistem immobilizer.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-white font-bold mb-6 tracking-widest uppercase text-xs">Pintasan</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="/#services" className="hover:text-white transition-colors">Layanan Kami</Link></li>
              <li><Link href="/#location" className="hover:text-white transition-colors">Lokasi & Operasional</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog & Edukasi</Link></li>
              <li><Link href="/admin/login" className="hover:text-primary transition-colors">Admin Area</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-white font-bold mb-6 tracking-widest uppercase text-xs">Hubungi Kami</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li className="flex items-start gap-4">
                <svg className="h-5 w-5 text-primary shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <span>Jl. Depan Ferrari Variasi & Belakang Pasar Oebobo, Kupang.</span>
              </li>
              <li className="flex items-center gap-4 text-white">
                <svg className="h-5 w-5 text-primary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                <span className="font-bold text-lg">0813-3942-4336</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-zinc-900 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-600 text-sm font-medium">© {new Date().getFullYear()} Ahli Kunci Kupang. All rights reserved.</p>
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-8">
            <div className="text-primary font-bold text-sm tracking-widest uppercase">Buka Setiap Hari</div>
            <div className="text-zinc-600 font-black text-xl italic tracking-tighter opacity-20">24/7 SIAGA</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
