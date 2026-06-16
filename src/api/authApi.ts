import type { LoginRequest, LoginResponse } from '../object/auth.ts'

export const BASE_URL = import.meta.env.VITE_API_URL

export async function postLogin(credentials: LoginRequest): Promise<LoginResponse> {
  const response = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(credentials)
  });

  const data = await response.json();

  if (!response.ok) {
    return { success: false, error: data.error ?? 'Request failed' };
  }

  // Store the access token in memory
  if (data.accessToken) {
    sessionStorage.setItem('accessToken', data.accessToken);
  }

  return { success: true };
}
