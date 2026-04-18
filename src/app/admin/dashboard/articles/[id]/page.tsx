import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import ArticleForm from '@/components/forms/ArticleForm';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditArticlePage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();
  
  const { data: article } = await supabase
    .from('articles')
    .select('*')
    .eq('id', id)
    .single();

  if (!article) notFound();

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-2">Edit Artikel</h1>
        <p className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">Lakukan Perubahan Pada Konten</p>
      </div>

      <ArticleForm initialData={article} id={id} />
    </div>
  );
}
