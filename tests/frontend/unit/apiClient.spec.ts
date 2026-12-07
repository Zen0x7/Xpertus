import { afterEach, describe, expect, it, vi } from 'vitest';
import { apiFetch, clearTokens, setTokens } from '@/api/client';

describe('apiFetch', () => {
    afterEach(() => {
        vi.unstubAllGlobals();
        clearTokens();
    });

    it('requests /api/health and returns the JSON body', async () => {
        const fetchMock = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({ status: 'ok' }),
        });
        vi.stubGlobal('fetch', fetchMock);

        await expect(apiFetch<{ status: string }>('/health')).resolves.toEqual({ status: 'ok' });
        expect(fetchMock.mock.calls[0][0]).toBe('/api/health');
    });

    it('throws when the API responds with a failure', async () => {
        vi.stubGlobal(
            'fetch',
            vi.fn().mockResolvedValue({
                ok: false,
                status: 500,
                statusText: 'Internal Server Error',
            }),
        );

        await expect(apiFetch('/health')).rejects.toThrow('API 500: Internal Server Error');
    });

    it('sends the JWT as a bearer token', async () => {
        setTokens('access-token');
        const fetchMock = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({}),
        });
        vi.stubGlobal('fetch', fetchMock);

        await apiFetch('/auth/me');

        const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
        expect(new Headers(init.headers).get('Authorization')).toBe('Bearer access-token');
    });
});
