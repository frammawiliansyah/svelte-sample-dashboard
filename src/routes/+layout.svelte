<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { authStore } from '$lib/stores/auth';
	import Sidebar from '$lib/components/layout/Sidebar.svelte';
	import TopNavbar from '$lib/components/layout/TopNavbar.svelte';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();

	onMount(() => {
		authStore.init();
	});

	$effect(() => {
		const unsubscribe = authStore.subscribe((state) => {
			if (!state.isAuthenticated && $page.url.pathname !== '/login') {
				goto('/login');
			}
			if (state.isAuthenticated && $page.url.pathname === '/login') {
				goto('/');
			}
		});
		return unsubscribe;
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{#if $page.url.pathname === '/login'}
	{@render children()}
{:else}
	<div class="flex h-screen bg-gray-50">
		<Sidebar />
		<div class="flex-1 flex flex-col overflow-hidden ml-64">
			<TopNavbar />
			<main class="flex-1 overflow-y-auto p-6">
				{@render children()}
			</main>
		</div>
	</div>
{/if}
