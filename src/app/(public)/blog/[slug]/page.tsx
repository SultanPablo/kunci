import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/public';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  
  const { data: article } = await supabase
    .from('articles')
    .select('meta_title, meta_description, title')
    .eq('slug', slug)
    .single();

  if (!article) return { title: 'Not Found' };

  return {
    title: article.meta_title || article.title,
    description: article.meta_description,
  };
}

export default async function ArticleDetail({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();
  
  const { data: article } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .single();

  if (!article) notFound();

  // Article Schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": article.title,
    "datePublished": article.created_at,
    "dateModified": article.updated_at,
    "author": {
      "@type": "Organization",
      "name": "Ahli Kunci Kupang"
    }
  };

  return (
    <div className="pt-40 pb-20 bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <div className="container mx-auto px-6 max-w-3xl">
        <p className="text-primary text-xs font-bold uppercase tracking-widest mb-4">
          Published: {new Date(article.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">
          {article.title}
        </h1>
        
        <div className="prose prose-slate prose-lg max-w-none prose-headings:text-slate-900 prose-headings:font-bold prose-p:text-slate-600 prose-a:text-primary prose-img:rounded-3xl">
           <div dangerouslySetInnerHTML={{ __html: article.content }} />
        </div>

        <div className="mt-20 pt-10 border-t border-slate-100">
          <div className="bg-slate-50 p-8 rounded-[32px] flex flex-col items-center text-center">
            <h3 className="font-bold text-slate-900 mb-2">Butuh Bantuan Sesuai Artikel Ini?</h3>
            <p className="text-slate-500 text-sm mb-6">Hubungi kami sekarang untuk konsultasi gratis.</p>
            <a href="https://wa.me/6281339424336" className="btn-primary">
              Chat WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
