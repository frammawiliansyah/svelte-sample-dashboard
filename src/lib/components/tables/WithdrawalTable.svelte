<script lang="ts">
	import type { Withdrawal } from '$lib/types';
	import Badge from '$lib/components/ui/Badge.svelte';

	let {
		withdrawals = $bindable(),
		selectedStores = $bindable()
	} = $props<{
		withdrawals: Withdrawal[];
		selectedStores?: string[];
	}>();

	let searchQuery = $state('');
	let statusFilter = $state<string>('all');
	let currentPage = $state(1);
	const itemsPerPage = 10;

	const filteredWithdrawals = $derived(() => {
		let filtered = withdrawals;

		if (selectedStores && selectedStores.length > 0) {
			filtered = filtered.filter((w) => selectedStores.includes(w.storeId));
		}

		if (searchQuery) {
			const query = searchQuery.toLowerCase();
			filtered = filtered.filter(
				(w) =>
					w.id.toLowerCase().includes(query) ||
					w.storeName.toLowerCase().includes(query) ||
					w.bankDetails.accountNumber.includes(query)
			);
		}

		if (statusFilter !== 'all') {
			filtered = filtered.filter((w) => w.status === statusFilter);
		}

		return filtered;
	});

	const paginatedWithdrawals = $derived(() => {
		const start = (currentPage - 1) * itemsPerPage;
		return filteredWithdrawals().slice(start, start + itemsPerPage);
	});

	const totalPages = $derived(Math.ceil(filteredWithdrawals().length / itemsPerPage));

	function getStatusVariant(status: Withdrawal['status']) {
		switch (status) {
			case 'completed':
				return 'success';
			case 'approved':
				return 'info';
			case 'pending':
				return 'warning';
			case 'rejected':
				return 'error';
			default:
				return 'default';
		}
	}

	function formatCurrency(amount: number) {
		return new Intl.NumberFormat('en-US', {
			style: 'currency',
			currency: 'USD',
			minimumFractionDigits: 2
		}).format(amount);
	}
</script>

<div class="space-y-4">
	<!-- Filters -->
	<div class="flex flex-wrap gap-4 items-end">
		<div class="flex-1 min-w-[200px]">
			<label for="withdrawal-search" class="block text-sm font-medium text-gray-700 mb-1">Search</label>
			<input
				id="withdrawal-search"
				type="text"
				class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
				placeholder="Search withdrawals..."
				bind:value={searchQuery}
			/>
		</div>
		<div class="min-w-[150px]">
			<label for="withdrawal-status" class="block text-sm font-medium text-gray-700 mb-1">Status</label>
			<select
				id="withdrawal-status"
				class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
				bind:value={statusFilter}
			>
				<option value="all">All Status</option>
				<option value="pending">Pending</option>
				<option value="approved">Approved</option>
				<option value="completed">Completed</option>
				<option value="rejected">Rejected</option>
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
							Withdraw Request ID
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Store
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Amount
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Request Date
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Processed Date
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Bank Destination/VA
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Status
						</th>
					</tr>
				</thead>
				<tbody class="bg-white divide-y divide-gray-200">
					{#each paginatedWithdrawals() as withdrawal}
						<tr class="hover:bg-gray-50">
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{withdrawal.id}</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
								{withdrawal.storeName}
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
								{formatCurrency(withdrawal.amount)}
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
								{new Date(withdrawal.requestDate).toLocaleString('id-ID')}
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
								{withdrawal.processedDate
									? new Date(withdrawal.processedDate).toLocaleString('id-ID')
									: '-'}
							</td>
							<td class="px-6 py-4 text-sm text-gray-500">
								<div>
									<div>{withdrawal.bankDetails.bankName}</div>
									<div class="text-xs text-gray-400">
										{withdrawal.bankDetails.accountNumber} - {withdrawal.bankDetails.accountName}
									</div>
								</div>
							</td>
							<td class="px-6 py-4 whitespace-nowrap">
								<Badge variant={getStatusVariant(withdrawal.status)}>{withdrawal.status}</Badge>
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
					{Math.min(currentPage * itemsPerPage, filteredWithdrawals().length)} of
					{filteredWithdrawals().length} results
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

