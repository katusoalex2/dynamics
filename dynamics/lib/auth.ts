const TOKEN_KEY = 'luna_token';

interface TokenPayload {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  isAdmin: boolean;
  exp: number;
}

function decodeToken(token: string): TokenPayload | null {
  try {
    const base64Payload = token.split('.')[1];
    const payload = JSON.parse(atob(base64Payload));
    return payload as TokenPayload;
  } catch {
    return null;
  }
}

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function removeToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export function getUser(): TokenPayload | null {
  const token = getToken();
  if (!token) return null;
  return decodeToken(token);
}

export function isLoggedIn(): boolean {
  const token = getToken();
  if (!token) return false;
  const payload = decodeToken(token);
  if (!payload) return false;
  // Check expiry
  return payload.exp * 1000 > Date.now();
}

export function isAdmin(): boolean {
  const user = getUser();
  return !!user?.isAdmin;
}

export function logout(): void {
  removeToken();
  window.location.href = '/auth/login';
}
