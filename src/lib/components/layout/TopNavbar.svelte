<script lang="ts">
	import { authStore } from '$lib/stores/auth';
	import { goto } from '$app/navigation';
	import { User, ChevronDown, LogOut } from 'lucide-svelte';
	import { onMount } from 'svelte';
	import type { User as UserType } from '$lib/types';

	let showProfileMenu = $state(false);
	let user = $state<UserType | null>(null);

	onMount(() => {
		const unsubscribe = authStore.subscribe((state) => {
			user = state.user;
		});
		return unsubscribe;
	});

	function handleProfileClick() {
		goto('/profile');
		showProfileMenu = false;
	}

	function handleLogout() {
		authStore.logout();
		goto('/login');
		showProfileMenu = false;
	}
</script>

<header class="sticky top-0 z-30 bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6">
	<div class="flex-1">
		<h2 class="text-xl font-semibold text-gray-900">Dashboard</h2>
	</div>

	<div class="relative">
		<button
			onclick={() => (showProfileMenu = !showProfileMenu)}
			class="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors"
		>
			<div class="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
				<User class="w-5 h-5 text-primary-600" />
			</div>
			<span class="text-sm font-medium text-gray-700">{user?.name || 'User'}</span>
			<ChevronDown class="w-4 h-4 text-gray-500" />
		</button>

		{#if showProfileMenu}
			<div
				class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50"
			>
				<button
					onclick={handleProfileClick}
					class="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
				>
					<User class="w-4 h-4" />
					Profile
				</button>
				<button
					onclick={handleLogout}
					class="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
				>
					<LogOut class="w-4 h-4" />
					Logout
				</button>
			</div>
		{/if}
	</div>
</header>

<svelte:window
	onclick={(e) => {
		if (!(e.target as HTMLElement).closest('.relative')) {
			showProfileMenu = false;
		}
	}}
/>

