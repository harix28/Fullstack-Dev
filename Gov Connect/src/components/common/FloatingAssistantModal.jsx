import React, { useEffect, useState } from 'react';
import { Bot, X } from 'lucide-react';
import AssistantChat from '@/components/common/AssistantChat';

export default function FloatingAssistantModal() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  return <div className="fixed bottom-5 right-5 z-50">
    {open ? <section role="dialog" aria-label="Ask Sarkar AI" className="w-[min(400px,calc(100vw-40px))] shadow-xl">
      <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="absolute right-3 top-4 z-10 rounded-lg p-1 text-[#52665E] hover:bg-[#EEF4F0]"><X className="h-4 w-4" /></button>
      <AssistantChat compact />
    </section> : <button type="button" onClick={() => setOpen(true)} className="flex items-center gap-2 rounded-full bg-[#173B35] px-4 py-3 font-semibold text-white shadow-lg"><Bot className="h-5 w-5" />Ask Sarkar AI</button>}
  </div>;
}
