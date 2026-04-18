import Link from 'next/link';
import { createClient } from '@/lib/supabase/public';

export const metadata = {
  title: 'Blog & Tips Ahli Kunci Kupang',
  description: 'Informasi seputar duplikat kunci, immobilizer, smartkey, dan tips keamanan kunci untuk Anda di Kupang.',
};

export default async function BlogPage() {
  const supabase = await createClient();
  
  const { data: articles, error } = await supabase
    .from('articles')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: false });

  return (
    <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="heading-lg text-slate-900 mb-6">Blog & Tips Ahli Kunci</h1>
          <p className="text-slate-500">
            Dapatkan informasi terbaru seputar teknologi kunci, tips perawatan immobilizer, dan kabar terbaru dari kami.
          </p>
        </div>

        {error && (
          <div className="text-center py-10 text-red-500">
            Gagal memuat artikel. Silakan coba lagi nanti.
          </div>
        )}

        {articles && articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <Link 
                key={article.id} 
                href={`/blog/${article.slug}`}
                className="group bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="aspect-video bg-slate-200">
                  {/* Image placeholder */}
                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                    <svg className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  </div>
                </div>
                <div className="p-8">
                  <p className="text-primary text-xs font-bold uppercase tracking-widest mb-3">
                    {new Date(article.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                  <h2 className="text-slate-900 font-bold text-xl mb-4 group-hover:text-primary transition-colors leading-tight">
                    {article.title}
                  </h2>
                  <div className="text-slate-500 text-sm line-clamp-3 mb-6" dangerouslySetInnerHTML={{ __html: article.content.substring(0, 150) + '...' }} />
                  <span className="text-primary text-sm font-bold flex items-center">
                    Baca Selengkapnya
                    <svg className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="bg-white p-12 rounded-[40px] border border-dashed border-slate-200 inline-block max-w-md">
              <p className="text-slate-400 font-medium mb-2">Belum ada artikel yang diterbitkan.</p>
              <p className="text-slate-300 text-sm">Kembali lagi nanti untuk tips menarik!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
