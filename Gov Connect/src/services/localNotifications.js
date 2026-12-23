const key = id => 'govconnect_notifications_' + (id || 'local');
export function getLocalNotifications(id) {
  try { return JSON.parse(localStorage.getItem(key(id)) || '[]'); } catch { return []; }
}
export function addLocalNotification(id, message, href) {
  const items = getLocalNotifications(id);
  items.unshift({ id: crypto.randomUUID(), message, href, read: false, createdAt: new Date().toISOString() });
  localStorage.setItem(key(id), JSON.stringify(items.slice(0, 100)));
}
export function markLocalRead(id, notificationId) {
  const items = getLocalNotifications(id).map(item => !notificationId || item.id === notificationId ? { ...item, read: true } : item);
  localStorage.setItem(key(id), JSON.stringify(items));
  return items;
}
