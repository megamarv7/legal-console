const API_URL = import.meta.env.VITE_API_URL as string | undefined;

export class ApiError extends Error {
  code: string;
  constructor(message: string, code = '') { super(message); this.code = code; }
}
export const msg = (e: unknown) => (e instanceof Error ? e.message : String(e));

// text/plain menghindari preflight CORS yang tidak didukung Apps Script.
export async function call<T = object>(
  action: string, payload: Record<string, unknown> = {}, token?: string,
): Promise<T> {
  if (!API_URL) throw new ApiError('VITE_API_URL belum diatur di file .env');
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ action, token, ...payload }),
  });
  const json = await res.json();
  if (!json.ok) throw new ApiError(json.error || 'Terjadi kesalahan.', json.code);
  return json as T;
}
