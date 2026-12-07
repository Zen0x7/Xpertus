import { defineStore } from 'pinia';
import { ref } from 'vue';
import { apiFetch, clearTokens, getAccessToken, setTokens } from '@/api/client';

export interface AuthUser {
    id: number;
    name: string;
    email: string;
}

interface LoginResponse {
    user: AuthUser;
    access_token: string;
    refresh_token: string;
}

export const useAuthStore = defineStore('auth', () => {
    const user = ref<AuthUser | null>(null);
    const isAuthenticated = ref(getAccessToken() !== null);

    async function login(email: string, password: string): Promise<void> {
        const data = await apiFetch<LoginResponse>('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });

        setTokens(data.access_token, data.refresh_token);
        user.value = data.user;
        isAuthenticated.value = true;
    }

    async function fetchUser(): Promise<void> {
        const data = await apiFetch<{ user: AuthUser }>('/auth/me');
        user.value = data.user;
        isAuthenticated.value = true;
    }

    function logout(): void {
        clearTokens();
        user.value = null;
        isAuthenticated.value = false;
    }

    return { user, isAuthenticated, login, fetchUser, logout };
});
