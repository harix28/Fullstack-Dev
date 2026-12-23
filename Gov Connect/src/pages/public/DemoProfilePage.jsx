import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, FileText, Pencil, Save, User, X } from 'lucide-react';

const initialProfile = {
  name: 'Hari Sharma',
  email: 'hari.sharma@example.com',
  age: 23,
  state: 'Delhi',
  district: 'New Delhi',
  education: 'Master of Computer Applications',
  occupation: 'Student',
  annualIncome: 240000,
  familySize: 4,
  skills: 'Python, SQL, React, Data Analysis',
};

const sampleDocuments = [
  { id: 'identity', title: 'Identity summary', category: 'Identity', fields: p => [['Name', p.name], ['Age', p.age], ['Purpose', 'Illustrative identity record']] },
  { id: 'residence', title: 'Residence certificate sample', category: 'Residence', fields: p => [['Name', p.name], ['District', p.district], ['State', p.state]] },
  { id: 'education', title: 'Education certificate sample', category: 'Education', fields: p => [['Name', p.name], ['Course', p.education], ['Status', 'Demo student record']] },
  { id: 'income', title: 'Income statement sample', category: 'Income', fields: p => [['Name', p.name], ['Illustrative annual income', '₹' + Number(p.annualIncome).toLocaleString('en-IN')]] },
  { id: 'family', title: 'Household summary', category: 'Household', fields: p => [['Name', p.name], ['Family members', p.familySize], ['District', p.district]] },
];

const storageKey = 'govconnect_demo_profile_v1';
const fields = [
  ['name', 'Full name'], ['email', 'Email'], ['age', 'Age', 'number'],
  ['state', 'State'], ['district', 'District'], ['education', 'Education'],
  ['occupation', 'Occupation'], ['annualIncome', 'Annual income (₹)', 'number'],
  ['familySize', 'Family size', 'number'], ['skills', 'Skills'],
];
const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function downloadSample(doc, profile) {
  const rows = doc.fields(profile).map(([label, value]) => '<tr><th>' + escapeHtml(label) + '</th><td>' + escapeHtml(value) + '</td></tr>').join('');
  const html = '<!doctype html><html lang="en"><meta charset="utf-8"><title>' + escapeHtml(doc.title) +
    '</title><style>body{font:16px system-ui;max-width:700px;margin:60px auto;color:#173b35;padding:20px}h1{border-bottom:2px solid;padding-bottom:15px}th,td{text-align:left;padding:12px;border-bottom:1px solid #ddd}.notice{background:#fff1ce;padding:12px;font-weight:bold}</style>' +
    '<p class="notice">DEMO SAMPLE — NOT A VALID GOVERNMENT DOCUMENT</p><h1>' + escapeHtml(doc.title) + '</h1><table>' + rows + '</table></html>';
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'demo-' + doc.id + '.html';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function DemoProfilePage() {
  const [profile, setProfile] = useState(() => {
    try { return { ...initialProfile, ...JSON.parse(localStorage.getItem(storageKey) || '{}') }; }
    catch { return initialProfile; }
  });
  const [form, setForm] = useState(profile);
  const [editing, setEditing] = useState(false);
  const [selected, setSelected] = useState(null);
  const [notice, setNotice] = useState('');
  function save(e) {
    e.preventDefault();
    const next = { ...form, age: Number(form.age), annualIncome: Number(form.annualIncome), familySize: Number(form.familySize) };
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setProfile(next);
      setEditing(false);
      setNotice('Demo profile saved on this device.');
    } catch { setNotice('Could not save the demo profile in this browser.'); }
  }
  return <div className="min-h-screen bg-[#F6F8F6] text-[#142420]">
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-[#DFE6E1] bg-white/90 px-4 py-4 backdrop-blur-md sm:px-8">
      <Link to="/" className="flex items-center gap-2 text-sm font-bold text-[#173B35]"><ArrowLeft className="h-4 w-4" />GovConnect</Link>
      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">Demo workspace</span>
    </header>
    <main className="w-full space-y-6 px-4 py-8 sm:px-8">
      <div><h1 className="text-3xl font-extrabold text-[#173B35]">Demo citizen profile</h1>
        <p className="mt-1 text-sm text-[#52665E]">Fictional profile and sample documents for exploring GovConnect.</p></div>
      {notice && <p role="status" className="rounded-xl bg-[#EEF4F0] p-3 text-sm">{notice}</p>}
      <section className="rounded-2xl border border-[#DFE6E1] bg-white p-5 sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#173B35] text-white"><User className="h-7 w-7" /></span>
            <div><h2 className="text-xl font-bold">{profile.name}</h2><p className="text-sm text-[#52665E]">{profile.occupation} · {profile.education}</p></div>
          </div>
          {!editing && <button onClick={() => { setForm(profile); setEditing(true); setNotice(''); }} className="flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold"><Pencil className="h-4 w-4" />Edit profile</button>}
        </div>
        {editing ? <form onSubmit={save} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{fields.map(([key, label, type]) =>
            <label key={key} className="text-sm font-semibold">{label}
              <input required type={type || 'text'} min={type === 'number' ? 0 : undefined} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} className="mt-1 block w-full rounded-lg border border-[#DFE6E1] px-3 py-2 font-normal" />
            </label>)}</div>
          <div className="flex gap-2"><button className="flex items-center gap-2 rounded-xl bg-[#173B35] px-4 py-2 text-white"><Save className="h-4 w-4" />Save</button>
            <button type="button" onClick={() => setEditing(false)} className="rounded-xl border px-4 py-2">Cancel</button></div>
        </form> : <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{fields.map(([key, label]) =>
          <div key={key} className="rounded-xl bg-[#F6F8F6] p-3"><dt className="text-xs text-[#52665E]">{label}</dt>
            <dd className="mt-1 break-words text-sm font-semibold">{key === 'annualIncome' ? '₹' + Number(profile[key]).toLocaleString('en-IN') : profile[key]}</dd></div>)}</dl>}
      </section>
      <section className="space-y-4">
        <div><h2 className="text-xl font-bold">Sample documents</h2><p className="text-sm text-[#52665E]">Preview or download illustrative HTML documents. Each reflects the current demo profile.</p></div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{sampleDocuments.map(doc =>
          <article key={doc.id} className="rounded-2xl border border-[#DFE6E1] bg-white p-5">
            <FileText className="h-6 w-6 text-[#2D6A56]" />
            <span className="mt-3 inline-block rounded-full bg-[#EEF4F0] px-2 py-1 text-xs font-semibold">{doc.category}</span>
            <h3 className="mt-2 font-bold">{doc.title}</h3><p className="text-xs text-[#52665E]">Demo sample · HTML</p>
            <div className="mt-4 flex gap-3"><button onClick={() => setSelected(doc)} className="rounded-lg bg-[#173B35] px-3 py-2 text-sm text-white">Preview</button>
              <button onClick={() => downloadSample(doc, profile)} className="flex items-center gap-1 rounded-lg border px-3 py-2 text-sm"><Download className="h-4 w-4" />Download</button></div>
          </article>)}</div>
      </section>
    </main>
    {selected && <div className="fixed inset-0 z-30 flex items-center justify-center bg-black/40 p-4" onClick={() => setSelected(null)}>
      <section role="dialog" aria-modal="true" aria-label="Sample document preview" onClick={e => e.stopPropagation()} className="w-full max-w-lg space-y-4 rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-3"><h2 className="text-xl font-bold">{selected.title}</h2><button onClick={() => setSelected(null)} aria-label="Close preview"><X className="h-5 w-5" /></button></div>
        <p className="rounded-lg bg-amber-100 p-3 text-xs font-bold text-amber-900">DEMO SAMPLE — NOT A VALID GOVERNMENT DOCUMENT</p>
        <dl className="space-y-2">{selected.fields(profile).map(([label, value]) => <div key={label} className="flex justify-between gap-3 border-b pb-2 text-sm"><dt>{label}</dt><dd className="text-right font-semibold">{value}</dd></div>)}</dl>
        <button onClick={() => downloadSample(selected, profile)} className="flex items-center gap-2 rounded-xl bg-[#173B35] px-4 py-2 text-white"><Download className="h-4 w-4" />Download sample</button>
      </section>
    </div>}
  </div>;
}
