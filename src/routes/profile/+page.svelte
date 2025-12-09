<script lang="ts">
	import Card from '$lib/components/ui/Card.svelte';
	import ProfileForm from '$lib/components/forms/ProfileForm.svelte';
	import { authStore } from '$lib/stores/auth';
	import { onMount } from 'svelte';
	import type { User } from '$lib/types';

	let user = $state<User | null>(null);

	onMount(() => {
		const unsubscribe = authStore.subscribe((state) => {
			user = state.user;
		});
		return unsubscribe;
	});

	function handleSave(updatedUser: User) {
		if (user) {
			user = updatedUser;
		}
	}
</script>

<svelte:head>
	<title>Profile - Sample</title>
</svelte:head>

<div class="space-y-6">
	<Card title="Profile Settings">
		{#if user}
			<ProfileForm user={user} onSave={handleSave} />
		{:else}
			<p class="text-gray-500">Loading profile...</p>
		{/if}
	</Card>
</div>

