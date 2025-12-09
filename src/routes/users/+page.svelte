<script lang="ts">
	import UserTable from '$lib/components/tables/UserTable.svelte';
	import UserFormModal from '$lib/components/modals/UserFormModal.svelte';
	import Card from '$lib/components/ui/Card.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import { mockUsers } from '$lib/data/mockData';
	import { Plus } from 'lucide-svelte';
	import type { User } from '$lib/types';

	let users = $state([...mockUsers]);
	let showModal = $state(false);
	let selectedUser = $state<User | null>(null);
	let isEditMode = $state(false);

	function handleEdit(user: User) {
		selectedUser = user;
		isEditMode = true;
		showModal = true;
	}

	function handleDelete(user: User) {
		if (confirm(`Are you sure you want to delete ${user.name}?`)) {
			users = users.filter((u) => u.id !== user.id);
		}
	}

	function handleToggleStatus(user: User) {
		users = users.map((u) =>
			u.id === user.id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u
		);
	}

	function handleAdd() {
		selectedUser = null;
		isEditMode = false;
		showModal = true;
	}

	function handleSave(user: User) {
		if (isEditMode) {
			users = users.map((u) => (u.id === user.id ? { ...u, ...user } : u));
		} else {
			users = [...users, user];
		}
		showModal = false;
		selectedUser = null;
	}

	function handleCloseModal() {
		showModal = false;
		selectedUser = null;
	}
</script>

<svelte:head>
	<title>Users - Sample</title>
</svelte:head>

<div class="space-y-6">
	<Card>
		<div class="space-y-4">
			<div class="flex items-center justify-between">
				<h2 class="text-xl font-semibold text-gray-900">User Management</h2>
				<Button onclick={handleAdd}>
					<Plus class="w-4 h-4 mr-2" />
					Add User
				</Button>
			</div>

			<UserTable
				users={users}
				onEdit={handleEdit}
				onDelete={handleDelete}
				onToggleStatus={handleToggleStatus}
			/>
		</div>
	</Card>
</div>

{#if showModal}
	<UserFormModal
		user={selectedUser}
		onClose={handleCloseModal}
		onSave={handleSave}
	/>
{/if}

