const API_URL = import.meta.env.VITE_API_URL || 'https://genetic-editor-1.onrender.com';

export async function apiFetch(path, opts = {}) {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${API_URL}${cleanPath}`;
  const res = await fetch(url, opts);
  if (!res.ok) {
    const txt = await res.text().catch(() => null);
    throw new Error(txt || res.statusText || 'API error');
  }
  const contentType = res.headers.get('content-type') || '';
  return contentType.includes('application/json') ? res.json() : res.text();
}