import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { listLocalGrievances, saveLocalGrievance } from '@/services/localGrievances';
import ROUTES from '@/constants/routes';

export default function GrievanceDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [item, setItem] = useState(() => listLocalGrievances(user?.id).find(x => x.id === id));
  const [reference, setReference] = useState(item?.referenceNumber || '');
  const [error, setError] = useState('');
  if (!item) return <div>Grievance not found. <Link to={ROUTES.GRIEVANCES} className="underline">Back to grievances</Link></div>;
  function saveReference(e) {
    e.preventDefault();
    try { setItem(saveLocalGrievance(user?.id, { ...item, referenceNumber: reference.trim() })); setError(''); }
    catch { setError('Could not save the reference in this browser.'); }
  }
  return <div className="space-y-5">
    <Link to={ROUTES.GRIEVANCES} className="text-sm text-[#2D6A56] underline">Back to grievances</Link>
    <div className="space-y-3 rounded-2xl border border-[#DFE6E1] bg-white p-6">
      <h1 className="text-2xl font-bold">{item.title}</h1>
      <p className="text-sm capitalize text-[#52665E]">{item.status} - {item.department || item.category}</p>
      <p className="whitespace-pre-wrap">{item.description}</p>
      {item.aiDraft && <><h2 className="font-bold">Complaint draft</h2><pre className="whitespace-pre-wrap font-sans text-sm">{item.aiDraft}</pre></>}
      <Link to={ROUTES.GRIEVANCE_NEW} state={{ ...item, draft: item.aiDraft }} className="inline-block rounded-lg bg-[#173B35] px-4 py-2 text-sm text-white">Edit draft</Link>
      <a href={/^https?:\/\//i.test(item.portalUrl || '') ? item.portalUrl : 'https://pgportal.gov.in'} target="_blank" rel="noopener noreferrer" className="ml-3 text-sm text-[#2D6A56] underline">Open official portal</a>
      <form onSubmit={saveReference} className="space-y-2 border-t border-[#DFE6E1] pt-4">
        <label htmlFor="reference" className="block text-sm font-semibold">Acknowledgment number from official portal</label>
        <input id="reference" value={reference} onChange={e => setReference(e.target.value)} required className="w-full rounded-lg border border-[#DFE6E1] px-3 py-2" />
        <button className="rounded-lg bg-[#173B35] px-4 py-2 text-sm text-white">Save reference</button>
        {error && <p role="alert" className="text-red-700">{error}</p>}
      </form>
    </div>
  </div>;
}
