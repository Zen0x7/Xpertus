import { afterEach, describe, expect, it, vi } from 'vitest';
import { apiFetch } from '@/api/client';

describe('apiFetch', () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it('pide /api/health y devuelve la respuesta JSON', async () => {
        const fetchMock = vi.fn().mockResolvedValue({
            ok: true,
            json: async () => ({ status: 'ok' }),
        });
        vi.stubGlobal('fetch', fetchMock);

        await expect(apiFetch<{ status: string }>('/health')).resolves.toEqual({ status: 'ok' });
        expect(fetchMock).toHaveBeenCalledWith('/api/health', {
            headers: { 'Content-Type': 'application/json' },
        });
    });

    it('lanza un error cuando la API responde una falla', async () => {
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
});
