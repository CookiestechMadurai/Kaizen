export type MediaType = 'photo' | 'video';

export type MediaItem = {
  id: string;
  type: MediaType;
  caption: string;
  url: string;
  date: string;
};

export type PropertyItem = {
  id: string;
  name: string;
  media: MediaItem[];
};

export type ClientFeedback = {
  id: string;
  title: string;
  propertyName: string;
  message: string;
  date: string;
  status: 'new' | 'reviewed' | 'resolved';
};

export type ClientRecord = {
  id: string;
  name: string;
  email: string;
  username: string;
  password: string;
  phone: string;
  location: string;
  properties: PropertyItem[];
  feedbacks: ClientFeedback[];
};

export const PORTAL_CLIENTS_KEY = 'kaizen_portal_clients_v2';

export function loadClients(): ClientRecord[] {
  const saved = localStorage.getItem(PORTAL_CLIENTS_KEY);
  if (!saved) return [];
  try {
    const parsed = JSON.parse(saved) as ClientRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveClients(clients: ClientRecord[]) {
  localStorage.setItem(PORTAL_CLIENTS_KEY, JSON.stringify(clients));
}
