import React from 'react';
import ArticleForm from '@/components/forms/ArticleForm';

export default function CreateArticlePage() {
  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Buat Artikel Baru</h1>
        <p className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">Tulis Informasi Bermanfaat Untuk Pelanggan</p>
      </div>

      <ArticleForm />
    </div>
  );
}
