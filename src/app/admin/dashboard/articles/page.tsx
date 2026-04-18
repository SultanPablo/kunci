import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export default async function ArticlesListPage() {
  const supabase = await createClient();
  
  const { data: articles } = await supabase
    .from('articles')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-12">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Artikel</h1>
          <p className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">Kelola Semua Tulisan</p>
        </div>
        <Link href="/admin/dashboard/articles/create" className="btn-primary">
           + Artikel Baru
        </Link>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-slate-400">Judul</th>
              <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-slate-400">Status</th>
              <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-slate-400">Tanggal</th>
              <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-slate-400">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {articles && articles.map((article) => (
              <tr key={article.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-8 py-6">
                  <p className="font-bold text-slate-900 leading-tight">{article.title}</p>
                  <p className="text-xs text-slate-400 mt-1 italic">/{article.slug}</p>
                </td>
                <td className="px-8 py-6">
                  {article.is_published ? (
                    <span className="bg-emerald-100 text-emerald-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-emerald-200">Terbit</span>
                  ) : (
                    <span className="bg-slate-100 text-slate-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-slate-200">Draft</span>
                  )}
                </td>
                <td className="px-8 py-6 text-sm text-slate-500">
                  {new Date(article.created_at).toLocaleDateString('id-ID')}
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center space-x-4">
                    <Link href={`/admin/dashboard/articles/${article.id}`} className="text-primary font-bold text-xs hover:underline decoration-2 underline-offset-4">Edit</Link>
                    <Link href={`/blog/${article.slug}`} target="_blank" className="text-slate-400 font-bold text-xs hover:text-slate-900">Lihat</Link>
                  </div>
                </td>
              </tr>
            ))}
            {!articles || articles.length === 0 && (
              <tr>
                <td colSpan={4} className="px-8 py-20 text-center text-slate-400 text-sm italic">Belum ada artikel.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
