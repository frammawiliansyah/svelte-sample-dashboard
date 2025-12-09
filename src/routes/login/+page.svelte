<script lang="ts">
	import LoginForm from '$lib/components/forms/LoginForm.svelte';
	import { onMount } from 'svelte';
	import { authStore } from '$lib/stores/auth';
	import { goto } from '$app/navigation';

	onMount(() => {
		authStore.init();
		const unsubscribe = authStore.subscribe((state) => {
			if (state.isAuthenticated) {
				goto('/');
			}
		});
		return unsubscribe;
	});
</script>

<svelte:head>
	<title>Login - Sample Dashboard</title>
</svelte:head>

<div class="min-h-screen bg-gray-50 flex items-center justify-center px-4">
	<div class="max-w-md w-full">
		<div class="bg-white rounded-xl shadow-lg p-8">
			<div class="text-center mb-8">
				<h1 class="text-3xl font-bold text-primary-500 mb-2">Sample</h1>
				<p class="text-gray-600">Sign in to your dashboard</p>
			</div>
			<LoginForm />
		</div>
	</div>
</div>

