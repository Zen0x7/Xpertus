const ACCESS_KEY = 'xpertus.access_token';
const REFRESH_KEY = 'xpertus.refresh_token';
const baseUrl = (import.meta.env.VITE_API_BASE_URL ?? '/api').replace(/\/$/, '');

export function getAccessToken(): string | null {
    return localStorage.getItem(ACCESS_KEY);
}

function getRefreshToken(): string | null {
    return localStorage.getItem(REFRESH_KEY);
}

export function setTokens(accessToken: string, refreshToken?: string): void {
    localStorage.setItem(ACCESS_KEY, accessToken);

    if (refreshToken) {
        localStorage.setItem(REFRESH_KEY, refreshToken);
    }
}

export function clearTokens(): void {
    localStorage.removeItem(ACCESS_KEY);
    localStorage.removeItem(REFRESH_KEY);
}

async function refreshAccessToken(): Promise<boolean> {
    const refreshToken = getRefreshToken();

    if (!refreshToken) {
        return false;
    }

    try {
        const response = await fetch(`${baseUrl}/auth/refresh`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ refresh_token: refreshToken }),
        });

        if (!response.ok) {
            return false;
        }

        const data = (await response.json()) as { access_token: string };
        setTokens(data.access_token);

        return true;
    } catch {
        return false;
    }
}

export async function apiFetch<T>(path: string, init: RequestInit = {}, retry = true): Promise<T> {
    const url = `${baseUrl}/${path.replace(/^\//, '')}`;
    const headers = new Headers(init.headers);
    headers.set('Content-Type', 'application/json');

    const token = getAccessToken();

    if (token) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    const response = await fetch(url, { ...init, headers });

    if (response.status === 401 && retry && !path.includes('/auth/login') && (await refreshAccessToken())) {
        return apiFetch<T>(path, init, false);
    }

    if (!response.ok) {
        throw new Error(`API ${response.status}: ${response.statusText}`);
    }

    return response.json() as Promise<T>;
}
