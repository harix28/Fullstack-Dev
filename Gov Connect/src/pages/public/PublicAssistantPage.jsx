import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AssistantChat from '@/components/common/AssistantChat';
import { useAuth } from '@/context/AuthContext';
import { listLocalGrievances } from '@/services/localGrievances';

export default function PublicAssistantPage() {
  const { user } = useAuth();
  const drafts = listLocalGrievances(user?.id);
  return <div className="min-h-screen bg-[#F6F8F6]">
    <Navbar />
    <main className="mx-auto w-full space-y-5 px-4 py-6 sm:px-6 lg:px-8">
      <div><h1 className="text-2xl font-bold text-[#173B35]">Ask Sarkar AI</h1><p className="text-sm text-[#52665E]">Write a grievance, review your letter and get submission guidance.</p></div>
      <AssistantChat />
      {drafts.length > 0 && <section className="space-y-3">
        <h2 className="text-lg font-bold">Drafts on this device</h2>
        {drafts.map(d => <Link key={d.id} to={'/ask-sarkar/draft?id=' + encodeURIComponent(d.id)} className="block rounded-xl border border-[#DFE6E1] bg-white p-4 hover:border-[#2D6A56]">
          <span className="font-semibold">{d.title}</span><span className="ml-3 text-xs capitalize text-[#52665E]">{d.status}</span>
        </Link>)}
      </section>}
    </main>
    <Footer />
  </div>;
}
