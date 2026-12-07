<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = useRouter();
const auth = useAuthStore();

onMounted(async () => {
    if (auth.user !== null) {
        return;
    }

    try {
        await auth.fetchUser();
    } catch {
        auth.logout();
        await router.push('/login');
    }
});

async function logout(): Promise<void> {
    auth.logout();
    await router.push('/login');
}
</script>

<template>
    <main class="min-h-screen bg-white p-8 text-gray-900">
        <h1 class="text-2xl font-semibold">Xpertus</h1>
        <p v-if="auth.user" class="mt-2 text-sm text-gray-600">{{ auth.user.email }}</p>
        <button type="button" class="mt-4 rounded border border-gray-300 px-3 py-1 text-sm" @click="logout">
            Log out
        </button>
    </main>
</template>
