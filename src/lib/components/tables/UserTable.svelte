<script lang="ts">
	import type { User } from '$lib/types';
	import Badge from '$lib/components/ui/Badge.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import { Edit, Trash2, UserCheck, UserX } from 'lucide-svelte';

	let {
		users = $bindable(),
		onEdit,
		onDelete,
		onToggleStatus
	} = $props<{
		users: User[];
		onEdit?: (user: User) => void;
		onDelete?: (user: User) => void;
		onToggleStatus?: (user: User) => void;
	}>();

	let searchQuery = $state('');
	let roleFilter = $state<string>('all');
	let statusFilter = $state<string>('all');
	let currentPage = $state(1);
	const itemsPerPage = 10;

	const filteredUsers = $derived(() => {
		let filtered = users;

		if (searchQuery) {
			const query = searchQuery.toLowerCase();
			filtered = filtered.filter(
				(u) =>
					u.name.toLowerCase().includes(query) ||
					u.email.toLowerCase().includes(query)
			);
		}

		if (roleFilter !== 'all') {
			filtered = filtered.filter((u) => u.role === roleFilter);
		}

		if (statusFilter !== 'all') {
			filtered = filtered.filter((u) => u.status === statusFilter);
		}

		return filtered;
	});

	const paginatedUsers = $derived(() => {
		const start = (currentPage - 1) * itemsPerPage;
		return filteredUsers().slice(start, start + itemsPerPage);
	});

	const totalPages = $derived(Math.ceil(filteredUsers().length / itemsPerPage));

	function getRoleVariant(role: User['role']) {
		switch (role) {
			case 'admin':
				return 'error';
			case 'manager':
				return 'info';
			case 'viewer':
				return 'default';
			default:
				return 'default';
		}
	}

	function getStatusVariant(status: User['status']) {
		return status === 'active' ? 'success' : 'warning';
	}
</script>

<div class="space-y-4">
	<!-- Filters -->
	<div class="flex flex-wrap gap-4 items-end">
		<div class="flex-1 min-w-[200px]">
			<label for="user-search" class="block text-sm font-medium text-gray-700 mb-1">Search</label>
			<input
				id="user-search"
				type="text"
				class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
				placeholder="Search users..."
				bind:value={searchQuery}
			/>
		</div>
		<div class="min-w-[150px]">
			<label for="user-role" class="block text-sm font-medium text-gray-700 mb-1">Role</label>
			<select
				id="user-role"
				class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
				bind:value={roleFilter}
			>
				<option value="all">All Roles</option>
				<option value="admin">Admin</option>
				<option value="manager">Manager</option>
				<option value="viewer">Viewer</option>
			</select>
		</div>
		<div class="min-w-[150px]">
			<label for="user-status" class="block text-sm font-medium text-gray-700 mb-1">Status</label>
			<select
				id="user-status"
				class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
				bind:value={statusFilter}
			>
				<option value="all">All Status</option>
				<option value="active">Active</option>
				<option value="inactive">Inactive</option>
			</select>
		</div>
	</div>

	<!-- Table -->
	<div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
		<div class="overflow-x-auto">
			<table class="min-w-full divide-y divide-gray-200">
				<thead class="bg-gray-50">
					<tr>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Name
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Email
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Role
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Status
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Last Login
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Created
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Actions
						</th>
					</tr>
				</thead>
				<tbody class="bg-white divide-y divide-gray-200">
					{#each paginatedUsers() as user}
						<tr class="hover:bg-gray-50">
							<td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
								{user.name}
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
							<td class="px-6 py-4 whitespace-nowrap">
								<Badge variant={getRoleVariant(user.role)}>{user.role}</Badge>
							</td>
							<td class="px-6 py-4 whitespace-nowrap">
								<Badge variant={getStatusVariant(user.status)}>{user.status}</Badge>
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
								{user.lastLogin ? new Date(user.lastLogin).toLocaleString('id-ID') : '-'}
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
								{new Date(user.createdAt).toLocaleDateString('id-ID')}
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
								<div class="flex items-center gap-2">
									{#if onEdit}
										<button
											onclick={() => onEdit?.(user)}
											class="p-1.5 text-primary-600 hover:bg-primary-50 rounded transition-colors"
											title="Edit"
										>
											<Edit class="w-4 h-4" />
										</button>
									{/if}
									{#if onToggleStatus}
										<button
											onclick={() => onToggleStatus?.(user)}
											class="p-1.5 text-gray-600 hover:bg-gray-50 rounded transition-colors"
											title={user.status === 'active' ? 'Deactivate' : 'Activate'}
										>
											{#if user.status === 'active'}
												<UserX class="w-4 h-4" />
											{:else}
												<UserCheck class="w-4 h-4" />
											{/if}
										</button>
									{/if}
									{#if onDelete}
										<button
											onclick={() => onDelete?.(user)}
											class="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
											title="Delete"
										>
											<Trash2 class="w-4 h-4" />
										</button>
									{/if}
								</div>
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>

		<!-- Pagination -->
		{#if totalPages > 1}
			<div class="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
				<div class="text-sm text-gray-700">
					Showing {(currentPage - 1) * itemsPerPage + 1} to
					{Math.min(currentPage * itemsPerPage, filteredUsers().length)} of
					{filteredUsers().length} results
				</div>
				<div class="flex gap-2">
					<button
						class="px-3 py-2 border border-gray-300 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
						disabled={currentPage === 1}
						onclick={() => (currentPage = Math.max(1, currentPage - 1))}
					>
						Previous
					</button>
					<button
						class="px-3 py-2 border border-gray-300 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
						disabled={currentPage === totalPages}
						onclick={() => (currentPage = Math.min(totalPages, currentPage + 1))}
					>
						Next
					</button>
				</div>
			</div>
		{/if}
	</div>
</div>

