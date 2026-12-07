import { createPinia, setActivePinia } from 'pinia';
import { mount } from '@vue/test-utils';
import { beforeEach, describe, expect, it } from 'vitest';
import { createMemoryHistory, createRouter } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import { useAuthStore } from '@/stores/auth';

const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/', component: HomeView }],
});

describe('HomeView', () => {
    beforeEach(() => {
        setActivePinia(createPinia());
    });

    it('shows the authenticated user email', () => {
        const auth = useAuthStore();
        auth.user = { id: 1, name: 'Admin', email: 'admin@xpertus.test' };

        const wrapper = mount(HomeView, { global: { plugins: [router] } });

        expect(wrapper.text()).toContain('admin@xpertus.test');
    });
});
