import store from 'store';

export default function getAuthorizationToken() {
  const key = import.meta.env.VITE_APP_ACCESS_TOKEN_KEY || ''
  const token = store.get(key);

  if (!token) return '';

  return `Bearer ${token}`;
}
