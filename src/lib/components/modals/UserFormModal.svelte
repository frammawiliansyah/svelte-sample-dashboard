<script lang="ts">
	import type { User } from '$lib/types';
	import Button from '$lib/components/ui/Button.svelte';
	import { X } from 'lucide-svelte';

	let {
		user = null,
		onClose,
		onSave
	} = $props<{
		user: User | null;
		onClose: () => void;
		onSave: (user: User) => void;
	}>();

	let name = $state('');
	let email = $state('');
	let role = $state<User['role']>('viewer');
	let password = $state('');
	let error = $state('');

	const isEdit = $derived(user !== null);

	$effect(() => {
		if (user) {
			name = user.name || '';
			email = user.email || '';
			role = user.role || 'viewer';
			password = '';
		} else {
			name = '';
			email = '';
			role = 'viewer';
			password = '';
		}
	});

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		error = '';

		if (!name || !email) {
			error = 'Please fill in all required fields';
			return;
		}

		if (!isEdit && !password) {
			error = 'Password is required for new users';
			return;
		}

		if (password && password.length < 6) {
			error = 'Password must be at least 6 characters';
			return;
		}

		const userData: User = {
			id: user?.id || `user-${Date.now()}`,
			name,
			email,
			role,
			status: user?.status || 'active',
			createdAt: user?.createdAt || new Date().toISOString().split('T')[0],
			...(password && { password })
		};

		onSave(userData);
		onClose();
	}
</script>

<div
	class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
	role="dialog"
	aria-modal="true"
	aria-labelledby="user-form-title"
	onclick={(e) => {
		if (e.target === e.currentTarget) onClose();
	}}
	onkeydown={(e) => {
		if (e.key === 'Escape') onClose();
	}}
	tabindex="-1"
>
	<div class="bg-white rounded-xl shadow-xl max-w-md w-full">
		<div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
			<h2 id="user-form-title" class="text-xl font-semibold text-gray-900">
				{isEdit ? 'Edit User' : 'Add New User'}
			</h2>
			<button onclick={onClose} class="p-2 hover:bg-gray-100 rounded-lg transition-colors">
				<X class="w-5 h-5" />
			</button>
		</div>

		<form onsubmit={handleSubmit} class="p-6 space-y-4">
			<div>
				<label for="name" class="block text-sm font-medium text-gray-700 mb-1">Name *</label>
				<input
					id="name"
					type="text"
					bind:value={name}
					required
					class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
				/>
			</div>

			<div>
				<label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email *</label>
				<input
					id="email"
					type="email"
					bind:value={email}
					required
					class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
				/>
			</div>

			<div>
				<label for="role" class="block text-sm font-medium text-gray-700 mb-1">Role *</label>
				<select
					id="role"
					bind:value={role}
					class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
				>
					<option value="admin">Admin</option>
					<option value="manager">Manager</option>
					<option value="viewer">Viewer</option>
				</select>
			</div>

			<div>
				<label for="password" class="block text-sm font-medium text-gray-700 mb-1">
					Password {isEdit ? '(leave blank to keep current)' : '*'}
				</label>
				<input
					id="password"
					type="password"
					bind:value={password}
					required={!isEdit}
					class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
				/>
			</div>

			{#if error}
				<div class="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
					{error}
				</div>
			{/if}

			<div class="flex gap-3 pt-4">
				<Button type="button" variant="outline" onclick={onClose} class="flex-1">Cancel</Button>
				<Button type="submit" class="flex-1">Save</Button>
			</div>
		</form>
	</div>
</div>

