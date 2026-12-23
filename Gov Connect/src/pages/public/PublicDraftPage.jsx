import React, { useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useAuth } from '@/context/AuthContext';
import { listLocalGrievances, saveLocalGrievance } from '@/services/localGrievances';

export default function PublicDraftPage() {
  const { user } = useAuth();
  const location = useLocation();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [initial] = useState(() => listLocalGrievances(user?.id).find(d => d.id === params.get('id')) || location.state || {});
  const [title, setTitle] = useState(initial.title || '');
  const [draft, setDraft] = useState(initial.aiDraft || initial.draft || '');
  const [reference, setReference] = useState(initial.referenceNumber || '');
  const [error, setError] = useState('');
  function save(e) {
    e.preventDefault();
    try {
      saveLocalGrievance(user?.id, { ...initial, title, description: initial.description || draft, aiDraft: draft, referenceNumber: reference });
      navigate('/ask-sarkar');
    } catch { setError('Draft could not be saved on this device. Check the title and letter.'); }
  }
  return <div className="min-h-screen bg-[#F6F8F6]">
    <Navbar />
    <main className="w-full space-y-5 px-4 py-6 sm:px-6 lg:px-8">
      <Link to="/ask-sarkar" className="text-sm text-[#2D6A56] underline">Back to Ask Sarkar</Link>
      <h1 className="text-2xl font-bold text-[#173B35]">Review grievance letter</h1>
      <form onSubmit={save} className="space-y-4 rounded-2xl border border-[#DFE6E1] bg-white p-5">
        <label className="block text-sm font-semibold">Title<input required value={title} onChange={e => setTitle(e.target.value)} className="mt-1 block w-full rounded-lg border px-3 py-2" /></label>
        <label className="block text-sm font-semibold">Letter<textarea required rows={16} value={draft} onChange={e => setDraft(e.target.value)} className="mt-1 block w-full rounded-lg border px-3 py-2 font-normal" /></label>
        <p className="text-sm text-[#52665E]">Review the letter and check the responsible department. Submit through its official channel, then enter the acknowledgment number if available.</p>
        <label className="block text-sm font-semibold">Acknowledgment number (optional)<input value={reference} onChange={e => setReference(e.target.value)} className="mt-1 block w-full rounded-lg border px-3 py-2" /></label>
        <div className="flex flex-wrap gap-3">
          <button className="rounded-xl bg-[#173B35] px-4 py-2 text-white">Save on this device</button>
          <a href="https://pgportal.gov.in/" target="_blank" rel="noopener noreferrer" className="rounded-xl border px-4 py-2 text-[#2D6A56]">Open CPGRAMS</a>
        </div>
        {error && <p role="alert" className="text-red-700">{error}</p>}
      </form>
    </main>
    <Footer />
  </div>;
}
