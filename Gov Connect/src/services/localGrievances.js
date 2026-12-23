const key = userId => 'govconnect_grievances_' + (userId || 'local');

export function listLocalGrievances(userId) {
  try {
    const items = JSON.parse(localStorage.getItem(key(userId)) || '[]');
    return Array.isArray(items) ? items : [];
  } catch { return []; }
}

export function saveLocalGrievance(userId, data) {
  if (!data.title?.trim() || !data.description?.trim()) throw new Error('Title and description are required.');
  const items = listLocalGrievances(userId);
  const now = new Date().toISOString();
  const existing = items.find(item => item.id === data.id);
  const item = {
    ...existing, ...data,
    id: existing?.id || crypto.randomUUID(),
    createdAt: existing?.createdAt || now,
    updatedAt: now,
    status: data.referenceNumber?.trim() ? 'submitted' : 'draft',
  };
  localStorage.setItem(key(userId), JSON.stringify([item, ...items.filter(x => x.id !== item.id)]));
  try {
    addLocalNotification(userId, item.status === 'submitted' ? 'Grievance reference saved: ' + item.title : 'Grievance draft saved: ' + item.title, '/grievances/' + item.id);
  } catch { /* The draft is already saved. */ }
  return item;
}
import { addLocalNotification } from './localNotifications';

