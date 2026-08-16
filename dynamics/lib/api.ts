function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('luna_token');
}

interface FetchOptions extends RequestInit {
  auth?: boolean;
}

export async function apiFetch<T = unknown>(
  path: string,
  options: FetchOptions = {}
): Promise<T> {
  const { auth = true, headers = {}, ...rest } = options;

  const headersObj: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(headers as Record<string, string>),
  };

  if (auth) {
    const token = getToken();
    if (token) headersObj['Authorization'] = `Bearer ${token}`;
  }

  // The path starts with /api, so this calls the local Next.js API Routes directly
  const res = await fetch(path, {
    headers: headersObj,
    ...rest,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }

  return data as T;
}
