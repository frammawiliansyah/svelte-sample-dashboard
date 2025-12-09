<script lang="ts">
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { LayoutDashboard, Receipt, DollarSign, Users, LogOut } from 'lucide-svelte';
	import { authStore } from '$lib/stores/auth';

	const menuItems = [
		{ path: '/', label: 'Dashboard', icon: LayoutDashboard },
		{ path: '/transactions', label: 'Transactions', icon: Receipt },
		{ path: '/finance', label: 'Finance', icon: DollarSign },
		{ path: '/users', label: 'Users', icon: Users }
	];

	function handleLogout() {
		authStore.logout();
		goto('/login');
	}
</script>

<aside class="fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 flex flex-col z-40">
	<div class="p-6 border-b border-gray-200">
		<h1 class="text-2xl font-bold text-primary-500">Sample</h1>
		<p class="text-sm text-gray-500">Dashboard</p>
	</div>

	<nav class="flex-1 overflow-y-auto py-4">
		<ul class="space-y-1 px-3">
			{#each menuItems as item}
				<li>
					<a
						href={item.path}
						class="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors {item.path === $page.url.pathname
							? 'bg-primary-50 text-primary-700 font-medium'
							: 'text-gray-700 hover:bg-gray-50'}"
					>
						<svelte:component this={item.icon} class="w-5 h-5" />
						<span>{item.label}</span>
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<div class="p-4 border-t border-gray-200">
		<button
			onclick={handleLogout}
			class="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
		>
			<LogOut class="w-5 h-5" />
			<span>Logout</span>
		</button>
	</div>
</aside>

