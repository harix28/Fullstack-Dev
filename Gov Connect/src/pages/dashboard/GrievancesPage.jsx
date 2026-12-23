import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, FileText } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { listLocalGrievances } from '@/services/localGrievances';
import ROUTES from '@/constants/routes';

export default function GrievancesPage() {
  const { user } = useAuth();
  const [filter, setFilter] = useState('all');
  const items = listLocalGrievances(user?.id);
  const visible = items.filter(item => filter === 'all' || item.status === filter);
  return <div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h1 className="text-2xl font-bold">Grievances</h1><p className="text-sm text-[#52665E]">Manage your drafts and submission references on this device.</p></div>
      <Link to={ROUTES.GRIEVANCE_NEW} className="flex items-center gap-2 rounded-xl bg-[#173B35] px-4 py-2.5 text-sm font-semibold text-white"><Plus className="h-4 w-4" />New grievance</Link>
    </div>
    <div className="flex gap-2">{['all', 'draft', 'submitted'].map(f => <button key={f} onClick={() => setFilter(f)} className={'rounded-lg px-3 py-2 text-sm capitalize ' + (filter === f ? 'bg-[#173B35] text-white' : 'bg-white border border-[#DFE6E1]')}>{f}</button>)}</div>
    {visible.length ? <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{visible.map(item =>
      <Link key={item.id} to={ROUTES.GRIEVANCE_DETAIL(item.id)} className="rounded-2xl border border-[#DFE6E1] bg-white p-5 hover:border-[#2D6A56]">
        <div className="flex items-center justify-between gap-2"><FileText className="h-5 w-5 text-[#2D6A56]" /><span className="rounded-full bg-[#EEF4F0] px-2 py-1 text-xs capitalize">{item.status}</span></div>
        <h2 className="mt-3 font-bold">{item.title}</h2><p className="mt-1 text-sm text-[#52665E]">{item.description}</p>
        <p className="mt-3 text-xs text-[#52665E]">Updated {new Date(item.updatedAt).toLocaleDateString()}</p>
      </Link>)}</div> : <div className="rounded-2xl border border-[#DFE6E1] bg-white p-8 text-center text-[#52665E]">No grievances in this view yet.</div>}
  </div>;
}
