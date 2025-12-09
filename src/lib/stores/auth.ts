import { writable } from 'svelte/store';
import type { User } from '$lib/types';
import { browser } from '$app/environment';

interface AuthState {
	user: User | null;
	isAuthenticated: boolean;
}

const createAuthStore = () => {
	const { subscribe, set, update } = writable<AuthState>({
		user: null,
		isAuthenticated: false
	});

	return {
		subscribe,
		login: (email: string, password: string): boolean => {
			if (email && password) {
				const mockUser: User = {
					id: 'user-1',
					name: 'Admin User',
					email: email,
					role: 'admin',
					status: 'active',
					lastLogin: new Date().toISOString(),
					createdAt: '2024-01-01'
				};

				if (browser) {
					localStorage.setItem('auth_user', JSON.stringify(mockUser));
				}

				set({
					user: mockUser,
					isAuthenticated: true
				});
				return true;
			}
			return false;
		},
		logout: () => {
			if (browser) {
				localStorage.removeItem('auth_user');
			}
			set({
				user: null,
				isAuthenticated: false
			});
		},
		init: () => {
			if (browser) {
				const stored = localStorage.getItem('auth_user');
				if (stored) {
					try {
						const user = JSON.parse(stored) as User;
						set({
							user,
							isAuthenticated: true
						});
					} catch (e) {
						console.error('Failed to parse stored user', e);
					}
				}
			}
		}
	};
};

export const authStore = createAuthStore();

