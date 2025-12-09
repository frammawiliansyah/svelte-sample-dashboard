<script lang="ts">
	import Button from '$lib/components/ui/Button.svelte';
	import { authStore } from '$lib/stores/auth';
	import { goto } from '$app/navigation';

	let email = $state('');
	let password = $state('');
	let error = $state('');
	let isLoading = $state(false);

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		error = '';
		isLoading = true;

		if (!email || !password) {
			error = 'Please fill in all fields';
			isLoading = false;
			return;
		}

		await new Promise((resolve) => setTimeout(resolve, 500));

		const success = authStore.login(email, password);

		if (success) {
			goto('/');
		} else {
			error = 'Invalid email or password';
		}

		isLoading = false;
	}
</script>

<form onsubmit={handleSubmit} class="space-y-6">
	<div>
		<label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
		<input
			id="email"
			type="email"
			bind:value={email}
			required
			class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
			placeholder="admin@juskode.com"
		/>
	</div>

	<div>
		<label for="password" class="block text-sm font-medium text-gray-700 mb-1">Password</label>
		<input
			id="password"
			type="password"
			bind:value={password}
			required
			class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
			placeholder="Enter your password"
		/>
	</div>

	{#if error}
		<div class="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">{error}</div>
	{/if}

	<Button type="submit" class="w-full" disabled={isLoading}>
		{isLoading ? 'Logging in...' : 'Login'}
	</Button>
</form>

