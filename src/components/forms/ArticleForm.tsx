"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

interface ArticleFormProps {
  initialData?: any;
  id?: string;
}

export default function ArticleForm({ initialData, id }: ArticleFormProps) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [slug, setSlug] = useState(initialData?.slug || '');
  const [content, setContent] = useState(initialData?.content || '');
  const [metaTitle, setMetaTitle] = useState(initialData?.meta_title || '');
  const [metaDescription, setMetaDescription] = useState(initialData?.meta_description || '');
  const [isPublished, setIsPublished] = useState(initialData?.is_published || false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    if (!id) { // Only auto-slug for new articles
      setSlug(val.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, ''));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const articleData = {
      title,
      slug,
      content,
      meta_title: metaTitle || null,
      meta_description: metaDescription || null,
      is_published: isPublished,
      updated_at: new Date().toISOString(),
    };

    let error;
    if (id) {
      const { error: updateError } = await supabase
        .from('articles')
        .update(articleData)
        .eq('id', id);
      error = updateError;
    } else {
      const { error: insertError } = await supabase
        .from('articles')
        .insert([{ ...articleData, created_at: new Date().toISOString() }]);
      error = insertError;
    }

    if (error) {
      alert(error.message);
      setLoading(false);
    } else {
      router.push('/admin/dashboard/articles');
      router.refresh();
    }
  };

  const handleDelete = async () => {
    if (!id || !confirm('Yakin ingin menghapus artikel ini?')) return;
    setLoading(true);
    const { error } = await supabase.from('articles').delete().eq('id', id);
    if (error) {
      alert(error.message);
      setLoading(false);
    } else {
      router.push('/admin/dashboard/articles');
      router.refresh();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-10 max-w-4xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
           <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Judul Artikel</label>
                <input
                  type="text"
                  value={title}
                  onChange={handleTitleChange}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-bold text-lg"
                  placeholder="Contoh: Cara Duplikat Kunci Motor"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Slug (URL)</label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full px-6 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none text-slate-500 font-mono text-xs"
                  placeholder="cara-duplikat-kunci"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">Konten (Rich Text/HTML)</label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-6 py-6 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary min-h-[400px] text-sm leading-relaxed"
                  placeholder="Tulis konten artikel di sini (bisa menggunakan tag HTML)..."
                  required
                />
              </div>
           </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b pb-4 border-slate-50">Publishing</h3>
            <label className="flex items-center space-x-3 cursor-pointer group">
              <input 
                type="checkbox" 
                checked={isPublished} 
                onChange={(e) => setIsPublished(e.target.checked)}
                className="w-5 h-5 rounded-md border-slate-300 text-primary focus:ring-primary"
              />
              <span className="text-sm font-bold text-slate-700 group-hover:text-primary transition-colors">Tampilkan di Publik</span>
            </label>
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary"
            >
              {loading ? 'Menyimpan...' : 'Simpan Artikel'}
            </button>
            {id && (
              <button
                type="button"
                onClick={handleDelete}
                className="w-full py-4 text-red-500 text-xs font-bold uppercase tracking-widest hover:bg-red-50 rounded-2xl transition-all"
              >
                Hapus Artikel
              </button>
            )}
          </div>

          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b pb-4 border-slate-50">SEO Metadata</h3>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Meta Title</label>
              <input
                type="text"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none text-xs"
                placeholder="Judul khusus pencarian..."
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Meta Description</label>
              <textarea
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none text-xs min-h-[80px]"
                placeholder="Deskripsi singkat pencarian..."
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
