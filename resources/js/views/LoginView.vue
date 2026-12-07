<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const auth = useAuthStore();

const email = ref('');
const password = ref('');
const error = ref('');
const submitting = ref(false);

async function submit(): Promise<void> {
    error.value = '';
    submitting.value = true;

    try {
        await auth.login(email.value, password.value);
        await router.push('/');
    } catch {
        error.value = 'Invalid credentials.';
    } finally {
        submitting.value = false;
    }
}
</script>

<template>
    <main class="flex min-h-screen items-center justify-center bg-gray-50 p-8">
        <form class="w-full max-w-sm space-y-4" @submit.prevent="submit">
            <h1 class="text-2xl font-semibold text-gray-900">Sign in</h1>

            <label class="block text-sm text-gray-700">
                Email
                <input
                    v-model="email"
                    type="email"
                    required
                    autocomplete="username"
                    class="mt-1 w-full rounded border border-gray-300 p-2"
                />
            </label>

            <label class="block text-sm text-gray-700">
                Password
                <input
                    v-model="password"
                    type="password"
                    required
                    autocomplete="current-password"
                    class="mt-1 w-full rounded border border-gray-300 p-2"
                />
            </label>

            <p v-if="error" class="text-sm text-red-600">{{ error }}</p>

            <button
                type="submit"
                :disabled="submitting"
                class="w-full rounded bg-gray-900 p-2 text-white disabled:opacity-50"
            >
                Sign in
            </button>
        </form>
    </main>
</template>
