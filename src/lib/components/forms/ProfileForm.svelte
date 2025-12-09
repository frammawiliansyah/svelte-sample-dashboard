<script lang="ts">
	import Button from '$lib/components/ui/Button.svelte';
	import type { User } from '$lib/types';

	let {
		user = $bindable(),
		onSave
	} = $props<{
		user: User;
		onSave?: (user: User) => void;
	}>();

	let name = $state(user.name);
	let email = $state(user.email);
	let currentPassword = $state('');
	let newPassword = $state('');
	let confirmPassword = $state('');
	let showPasswordFields = $state(false);
	let error = $state('');
	let success = $state('');
	let isLoading = $state(false);

	function handleSave(e: SubmitEvent) {
		e.preventDefault();
		error = '';
		success = '';

		if (!name || !email) {
			error = 'Please fill in all required fields';
			return;
		}

		if (showPasswordFields) {
			if (!currentPassword || !newPassword || !confirmPassword) {
				error = 'Please fill in all password fields';
				return;
			}

			if (newPassword !== confirmPassword) {
				error = 'New passwords do not match';
				return;
			}

			if (newPassword.length < 6) {
				error = 'Password must be at least 6 characters';
				return;
			}
		}

		isLoading = true;

		setTimeout(() => {
			const updatedUser: User = {
				...user,
				name,
				email,
				...(showPasswordFields && { password: newPassword })
			};

			onSave?.(updatedUser);
			success = 'Profile updated successfully';
			isLoading = false;
			showPasswordFields = false;
			currentPassword = '';
			newPassword = '';
			confirmPassword = '';
		}, 500);
	}
</script>

<form onsubmit={handleSave} class="space-y-6">
	<div>
		<label for="name" class="block text-sm font-medium text-gray-700 mb-1">Name</label>
		<input
			id="name"
			type="text"
			bind:value={name}
			required
			class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
		/>
	</div>

	<div>
		<label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
		<input
			id="email"
			type="email"
			bind:value={email}
			required
			class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
		/>
	</div>

	<div>
		<button
			type="button"
			onclick={() => (showPasswordFields = !showPasswordFields)}
			class="text-sm text-primary-600 hover:text-primary-700 font-medium"
		>
			{showPasswordFields ? 'Cancel' : 'Change Password'}
		</button>
	</div>

	{#if showPasswordFields}
		<div class="space-y-4 p-4 bg-gray-50 rounded-lg">
			<div>
				<label for="currentPassword" class="block text-sm font-medium text-gray-700 mb-1">
					Current Password
				</label>
				<input
					id="currentPassword"
					type="password"
					bind:value={currentPassword}
					class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
				/>
			</div>

			<div>
				<label for="newPassword" class="block text-sm font-medium text-gray-700 mb-1">
					New Password
				</label>
				<input
					id="newPassword"
					type="password"
					bind:value={newPassword}
					class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
				/>
			</div>

			<div>
				<label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-1">
					Confirm New Password
				</label>
				<input
					id="confirmPassword"
					type="password"
					bind:value={confirmPassword}
					class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
				/>
			</div>
		</div>
	{/if}

	{#if error}
		<div class="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">{error}</div>
	{/if}

	{#if success}
		<div class="p-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-600">
			{success}
		</div>
	{/if}

	<Button type="submit" class="w-full" disabled={isLoading}>
		{isLoading ? 'Saving...' : 'Save Changes'}
	</Button>
</form>

