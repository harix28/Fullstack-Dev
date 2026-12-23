import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, Send, LoaderCircle } from 'lucide-react';
import { API_ENDPOINTS, apiRequest } from '@/services/api';
import { RecommendationCards, SourceCitations } from '@/components/common/AiResponseWidgets';

const prompts = ['Find welfare schemes', 'Show government jobs', 'Help draft a grievance', 'Which documents do I need?'];
const grievanceIntent = /grievance|complaint|shikayat|शिकायत|pothole|kachra|kooda|sadak|paani|pani|bijli|garbage|water supply|street.?light|street.?lamp|lamp.?post|सड़क|बिजली|पानी|कचरा/i;
const isHindi = text => /[\u0900-\u097f]|(?:in|mein|me) hindi|hindi (?:mein|me|language)/i.test(text);
const isBriefRequest = text => {
  const remaining = text.toLowerCase().replace(/\b(sarkar|ask|please|help|me|my|a|an|the|write|draft|create|make|full|complete|grievance|complaint|guide|and|or|pura|poora|likh|likho|likhdo|do|de|karo|krdo|krde|aur|mujhe|meri|mera|chahiye|ai|functional|kr|kar|bana|banao)\b/g, '').replace(/शिकायत|लिख|दो|बना|करो|कृपया|मेरी|मुझे/g, '').replace(/[\s.,!?-]/g, '');
  return remaining.length < 5;
};

function DraftEditor({ message, onOpen, onEdit }) {
  const [draft, setDraft] = useState(message.draft);
  const [instruction, setInstruction] = useState('');
  const [working, setWorking] = useState(false);
  const [status, setStatus] = useState('');
  async function revise(e) {
    e.preventDefault();
    if (!instruction.trim() || working) return;
    setWorking(true);
    setStatus('');
    try {
      const result = await apiRequest(API_ENDPOINTS.assistant.chat, {
        method: 'POST', body: JSON.stringify({ grievanceRevision: { draft, instruction } }),
        signal: AbortSignal.timeout(25000),
      });
      if (result.draft) {
        setDraft(result.draft);
        onEdit(result.draft);
        setInstruction('');
        setStatus('Revision ready. Review it before saving.');
      }
    } catch { setStatus('AI revision unavailable. You can edit the letter directly above.'); }
    finally { setWorking(false); }
  }
  return <div className="space-y-3 rounded-xl border border-[#DFE6E1] bg-white p-3">
    <h3 className="font-bold">Edit complaint letter / पत्र बदलें</h3>
    <textarea aria-label="Edit complaint letter" disabled={working} value={draft} onChange={e => { setDraft(e.target.value); onEdit(e.target.value); }} rows={12} className="w-full rounded-lg border border-[#DFE6E1] p-3 text-sm" />
    <form onSubmit={revise} className="flex flex-wrap gap-2">
      <input aria-label="Revision instructions" placeholder="e.g. Make it shorter" value={instruction} onChange={e => setInstruction(e.target.value)} className="min-w-0 flex-1 rounded-lg border px-3 py-2" />
      <button disabled={working || !instruction.trim()} className="rounded-lg border px-3 py-2 disabled:opacity-50">{working ? 'Revising…' : 'Revise'}</button>
    </form>
    {status && <p role="status" className="text-xs text-[#52665E]">{status}</p>}
    <div className="flex flex-wrap gap-2">
      <button onClick={() => onOpen(draft)} disabled={!draft.trim() || working} className="rounded-lg bg-[#173B35] px-3 py-2 text-white disabled:opacity-50">Continue to save</button>
      <button onClick={async () => { try { await navigator.clipboard.writeText(draft); setStatus('Letter copied.'); } catch { setStatus('Copy unavailable. Select the letter text to copy it.'); } }} className="rounded-lg border px-3 py-2">Copy</button>
    </div>
    <p className="text-xs text-[#52665E]">{message.draftSource === 'ai' ? 'AI-assisted draft' : 'Template draft'} · Nothing is submitted automatically.</p>
  </div>;
}

export default function AssistantChat({ compact = false }) {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [flow, setFlow] = useState(null);
  const bottom = useRef(null);
  const inFlight = useRef(false);
  const editedDrafts = useRef({});

  useEffect(() => {
    if (messages.length) bottom.current?.scrollIntoView({ block: 'nearest' });
  }, [messages, busy]);

  async function send(value) {
    const message = value.trim();
    if (!message || inFlight.current) return;
    const draftIndex = messages.findLastIndex(m => m.draft);
    if (!flow && draftIndex >= 0 && /^(please\s+)?(change|update|replace|make|shorten|revise|edit|add|remove|polish|rewrite|modify|formal|isko|ise|sudhar|बदल|इसे|इसमें)/i.test(message)) {
      setInput('');
      setMessages(prev => [...prev, { role: 'user', content: message }]);
      inFlight.current = true;
      setBusy(true);
      try {
        const original = messages[draftIndex];
        const result = await apiRequest(API_ENDPOINTS.assistant.chat, {
          method: 'POST', body: JSON.stringify({ grievanceRevision: { draft: editedDrafts.current[draftIndex] ?? original.draft, instruction: message } }),
          signal: AbortSignal.timeout(25000),
        });
        setMessages(prev => [...prev, { ...original, draft: result.draft, content: 'Updated draft. Please review and edit it before saving.' }]);
      } catch {
        setMessages(prev => [...prev, { role: 'assistant', content: 'Revision is unavailable right now. You can edit the letter directly in the draft above.' }]);
      } finally { inFlight.current = false; setBusy(false); }
      return;
    }
    if (flow) {
      setInput('');
      if (/^(cancel|stop|cancel karo|रद्द)$/i.test(message)) {
        setFlow(null);
        setMessages(prev => [...prev, { role: 'user', content: message }, { role: 'assistant', content: 'Grievance drafting cancelled.' }]);
        return;
      }
      setMessages(prev => [...prev, { role: 'user', content: message }]);
      const ready = { step: 'ready', facts: { issue: message, language: isHindi(message) ? 'hi' : 'en' } };
      setFlow(ready);
      await generateDraft(ready);
      return;
    }
    if (grievanceIntent.test(message)) {
      setInput('');
      setMessages(prev => [...prev, { role: 'user', content: message }]);
      if (isBriefRequest(message)) {
        setMessages(prev => [...prev, { role: 'assistant', content: 'Ek message mein problem aur jagah bata dijiye. Kab se hai aur kya action chahiye, pata ho toh add kar dein. Baaki details draft mein edit kar sakte hain. Details drafting ke liye AI service ko bheji ja sakti hain.' }]);
        setFlow({ step: 'details' });
      } else {
        const ready = { step: 'ready', facts: { issue: message, language: isHindi(message) ? 'hi' : 'en' } };
        setFlow(ready);
        await generateDraft(ready);
      }
      return;
    }
    inFlight.current = true;
    const history = messages.map(({ role, content }) => ({ role, content }));
    setMessages(prev => [...prev, { role: 'user', content: message }]);
    setInput('');
    setBusy(true);
    try {
      const result = await apiRequest(API_ENDPOINTS.assistant.chat, {
        method: 'POST', body: JSON.stringify({ message, history }),
        signal: AbortSignal.timeout(25000),
      });
      setMessages(prev => [...prev, { ...result, role: 'assistant', content: result.content || result.message || 'No response received.' }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Could not reach Ask Sarkar. Please try again.' }]);
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  async function generateDraft(ready) {
    if (inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    try {
      const result = await apiRequest(API_ENDPOINTS.assistant.chat, {
        method: 'POST',
        body: JSON.stringify({ grievanceDraft: ready.facts }),
        signal: AbortSignal.timeout(25000),
      });
      setMessages(prev => [...prev, { ...result, role: 'assistant', content: result.message }]);
      setFlow(null);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Draft could not be generated. Use Retry draft to try again.' }]);
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }

  function action(type, payload = {}) {
    if (type === 'view_scheme' && payload.id) navigate('/schemes/' + encodeURIComponent(payload.id));
    else if (type === 'view_job' && payload.id) navigate('/jobs/' + encodeURIComponent(payload.id));
    else if (type === 'create_grievance') navigate('/ask-sarkar/draft', { state: payload });
    else if (type === 'apply_official' && /^https?:\/\//i.test(payload.url || '')) window.open(payload.url, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className={'flex flex-col overflow-hidden rounded-2xl border border-[#DFE6E1] bg-white ' + (compact ? 'h-[min(70vh,560px)]' : 'min-h-[65vh]')}>
      <div className="flex items-center gap-3 border-b border-[#DFE6E1] bg-[#F6F8F6] px-5 py-4">
        <span className="rounded-xl bg-[#173B35] p-2 text-white"><Bot className="h-5 w-5" /></span>
        <div><h2 className="font-bold">Ask Sarkar AI</h2><p className="text-xs text-[#52665E]">Schemes, jobs, documents and grievances</p></div>
      </div>
      <div className="flex-1 space-y-4 overflow-y-auto p-4" aria-live="polite">
        {!messages.length && <div className="space-y-4">
          <p className="text-sm text-[#52665E]">Ask a question in Hindi or English to get started.</p>
          <div className="flex flex-wrap gap-2">{prompts.map(p => <button key={p} onClick={() => send(p)} className="rounded-xl border border-[#DFE6E1] bg-[#F6F8F6] px-3 py-2 text-left text-sm hover:bg-[#EEF4F0]">{p}</button>)}</div>
        </div>}
        {messages.map((m, i) => <div key={i} className={m.role === 'user' ? 'ml-auto max-w-[85%] rounded-2xl bg-[#173B35] px-4 py-3 text-sm text-white' : 'max-w-[95%] space-y-2 rounded-2xl bg-[#F6F8F6] px-4 py-3 text-sm text-[#142420]'}>
          <p className="whitespace-pre-wrap break-words">{m.content}</p>
          {m.role === 'assistant' && <>
            {m.draft && <DraftEditor message={m} onEdit={draft => { editedDrafts.current[i] = draft; }} onOpen={draft => action('create_grievance', { ...(m.actions?.find(a => a.type === 'create_grievance')?.payload || {}), draft, aiDraft: draft })} />}
            {m.guide?.length > 0 && <div><h3 className="font-bold">Next steps</h3><ol className="list-decimal space-y-1 pl-5">{m.guide.map((g, j) => <li key={j}>{g}</li>)}</ol>
              <a href="https://pgportal.gov.in/" target="_blank" rel="noopener noreferrer" className="text-[#2D6A56] underline">CPGRAMS portal</a>
            </div>}
            <RecommendationCards recommendations={m.recommendations} onAction={action} compact />
            <SourceCitations sources={m.sources} />
            {!m.draft && (m.actions || []).filter(a => a.type === 'create_grievance').map((a, j) => <button key={j} onClick={() => action(a.type, a.payload)} className="rounded-lg bg-[#173B35] px-3 py-2 text-white">{a.label || 'Review draft'}</button>)}
            <div className="flex flex-wrap gap-2">{(m.suggestions || []).slice(0, 4).map(p => <button key={p} disabled={busy} onClick={() => send(p)} className="rounded-lg border border-[#DFE6E1] bg-white px-2 py-1 text-xs">{p}</button>)}</div>
          </>}
        </div>)}
        {busy && <p className="flex items-center gap-2 text-sm text-[#52665E]"><LoaderCircle className="h-4 w-4 animate-spin" />Thinking…</p>}
        {flow?.step === 'ready' && !busy && <button onClick={() => generateDraft(flow)} className="rounded-lg bg-[#173B35] px-3 py-2 text-white">Retry draft</button>}
        <div ref={bottom} />
      </div>
      <form onSubmit={e => { e.preventDefault(); send(input); }} className="flex gap-2 border-t border-[#DFE6E1] p-3">
        <input aria-label="Message Ask Sarkar" value={input} onChange={e => setInput(e.target.value)} maxLength={4000} placeholder="Type your question…" className="min-w-0 flex-1 rounded-xl border border-[#DFE6E1] px-3 py-2 text-sm" />
        <button type="submit" disabled={busy || !input.trim()} aria-label="Send message" className="rounded-xl bg-[#173B35] px-3 text-white disabled:opacity-50"><Send className="h-4 w-4" /></button>
      </form>
    </div>
  );
}
