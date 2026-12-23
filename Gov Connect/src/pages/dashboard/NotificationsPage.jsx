import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Check } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getLocalNotifications, markLocalRead } from '@/services/localNotifications';

export default function NotificationsPage() {
  const { user } = useAuth();
  const [items, setItems] = useState(() => getLocalNotifications(user?.id));
  const [unreadOnly, setUnreadOnly] = useState(false);
  const visible = items.filter(item => !unreadOnly || !item.read);
  const mark = id => setItems(markLocalRead(user?.id, id));
  return <div className="space-y-5">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h1 className="text-2xl font-bold">Notifications</h1><p className="text-sm text-[#52665E]">Updates from your activity on this device.</p></div>
      <button onClick={() => mark()} disabled={!items.some(x => !x.read)} className="rounded-xl border border-[#DFE6E1] bg-white px-4 py-2 text-sm disabled:opacity-50">Mark all as read</button>
    </div>
    <div className="flex gap-2">{[false, true].map(value => <button key={String(value)} onClick={() => setUnreadOnly(value)} className={'rounded-lg px-3 py-2 text-sm ' + (value === unreadOnly ? 'bg-[#173B35] text-white' : 'bg-white border border-[#DFE6E1]')}>{value ? 'Unread' : 'All'}</button>)}</div>
    {!visible.length && <p className="rounded-xl bg-white p-6 text-[#52665E]">No notifications to show.</p>}
    {visible.map(item => <div key={item.id} className="flex items-start gap-3 rounded-xl border border-[#DFE6E1] bg-white p-4">
      <Bell className="h-5 w-5 shrink-0 text-[#2D6A56]" />
      <div className="flex-1"><p className={item.read ? 'text-sm' : 'text-sm font-bold'}>{item.message}</p><p className="text-xs text-[#52665E]">{new Date(item.createdAt).toLocaleString()}</p>
        {item.href && <Link to={item.href} onClick={() => mark(item.id)} className="text-sm text-[#2D6A56] underline">View details</Link>}
      </div>
      {!item.read && <button onClick={() => mark(item.id)} aria-label="Mark as read"><Check className="h-4 w-4" /></button>}
    </div>)}
  </div>;
}
