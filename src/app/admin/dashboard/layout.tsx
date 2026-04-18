import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/admin/login');
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 text-white flex flex-col fixed inset-y-0 shadow-2xl z-50">
        <div className="p-8 border-b border-white/5 flex items-center space-x-3">
          <div className="bg-primary p-2 rounded-xl">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
             </svg>
          </div>
          <span className="font-extrabold tracking-tight">Kunci CMS</span>
        </div>
        
        <nav className="flex-grow py-8 px-6 space-y-2">
          <Link href="/admin/dashboard" className="flex items-center space-x-3 px-6 py-4 rounded-2xl hover:bg-white/5 text-sm font-bold transition-all">
            <svg className="h-5 w-5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
            <span>Dashboard</span>
          </Link>
          <Link href="/admin/dashboard/articles" className="flex items-center space-x-3 px-6 py-4 rounded-2xl hover:bg-white/5 text-sm font-bold transition-all">
            <svg className="h-5 w-5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 2v4a2 2 0 002 2h4" /></svg>
            <span>Articles</span>
          </Link>
          <Link href="/" className="flex items-center space-x-3 px-6 py-4 rounded-2xl hover:bg-white/5 text-sm font-bold transition-all">
            <svg className="h-5 w-5 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            <span>Lihat Website</span>
          </Link>
        </nav>

        <div className="p-8 border-t border-white/5">
          <form action="/auth/signout" method="post">
             <button className="w-full py-4 text-slate-400 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors">Sign Out</button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-72 flex-grow p-12">
        {children}
      </main>
    </div>
  );
}
