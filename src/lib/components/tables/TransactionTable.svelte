<script lang="ts">
	import type { Transaction } from '$lib/types';
	import Badge from '$lib/components/ui/Badge.svelte';

	let {
		transactions = $bindable(),
		selectedStores = $bindable(),
		onTransactionClick
	} = $props<{
		transactions: Transaction[];
		selectedStores?: string[];
		onTransactionClick?: (transaction: Transaction) => void;
	}>();

	let searchQuery = $state('');
	let statusFilter = $state<string>('all');
	let paymentMethodFilter = $state<string>('all');
	let currentPage = $state(1);
	const itemsPerPage = 10;

	const filteredTransactions = $derived(() => {
		let filtered = transactions;

		if (selectedStores && selectedStores.length > 0) {
			filtered = filtered.filter((t) => selectedStores.includes(t.storeId));
		}

		if (searchQuery) {
			const query = searchQuery.toLowerCase();
			filtered = filtered.filter(
				(t) =>
					t.id.toLowerCase().includes(query) ||
					t.storeName.toLowerCase().includes(query) ||
					t.userName.toLowerCase().includes(query)
			);
		}

		if (statusFilter !== 'all') {
			filtered = filtered.filter((t) => t.status === statusFilter);
		}

		if (paymentMethodFilter !== 'all') {
			filtered = filtered.filter((t) => t.paymentMethod === paymentMethodFilter);
		}

		return filtered;
	});

	const paginatedTransactions = $derived(() => {
		const start = (currentPage - 1) * itemsPerPage;
		return filteredTransactions().slice(start, start + itemsPerPage);
	});

	const totalPages = $derived(Math.ceil(filteredTransactions().length / itemsPerPage));

	function getStatusVariant(status: Transaction['status']) {
		switch (status) {
			case 'paid':
				return 'success';
			case 'pending':
				return 'warning';
			case 'failed':
				return 'error';
			default:
				return 'default';
		}
	}

	function formatCurrency(amount: number) {
		return new Intl.NumberFormat('id-ID', {
			style: 'currency',
			currency: 'IDR',
			minimumFractionDigits: 0
		}).format(amount);
	}
</script>

<div class="space-y-4">
	<!-- Filters -->
	<div class="flex flex-wrap gap-4 items-end">
		<div class="flex-1 min-w-[200px]">
			<label for="transaction-search" class="block text-sm font-medium text-gray-700 mb-1">Search</label>
			<input
				id="transaction-search"
				type="text"
				class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
				placeholder="Search transactions..."
				bind:value={searchQuery}
			/>
		</div>
		<div class="min-w-[150px]">
			<label for="transaction-status" class="block text-sm font-medium text-gray-700 mb-1">Status</label>
			<select
				id="transaction-status"
				class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
				bind:value={statusFilter}
			>
				<option value="all">All Status</option>
				<option value="paid">Paid</option>
				<option value="pending">Pending</option>
				<option value="failed">Failed</option>
			</select>
		</div>
		<div class="min-w-[150px]">
			<label for="transaction-payment-method" class="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
			<select
				id="transaction-payment-method"
				class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
				bind:value={paymentMethodFilter}
			>
				<option value="all">All Methods</option>
				<option value="cash">Cash</option>
				<option value="card">Card</option>
				<option value="e-wallet">E-Wallet</option>
				<option value="bank_transfer">Bank Transfer</option>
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
							ID
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Store
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Customer
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Products
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Total
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Payment
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Status
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Date
						</th>
					</tr>
				</thead>
				<tbody class="bg-white divide-y divide-gray-200">
					{#each paginatedTransactions() as transaction}
						<tr
							class="hover:bg-gray-50 {onTransactionClick ? 'cursor-pointer' : ''}"
							onclick={() => onTransactionClick?.(transaction)}
						>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{transaction.id}</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
								{transaction.storeName}
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
								{transaction.userName}
							</td>
							<td class="px-6 py-4 text-sm text-gray-500">
								{transaction.products.map((p) => `${p.name} (${p.quantity})`).join(', ')}
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
								{formatCurrency(transaction.totalAmount)}
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
								{transaction.paymentMethod.replace('_', ' ').toUpperCase()}
							</td>
							<td class="px-6 py-4 whitespace-nowrap">
								<Badge variant={getStatusVariant(transaction.status)}>
									{transaction.status}
								</Badge>
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
								{new Date(transaction.createdAt).toLocaleString('id-ID')}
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
					{Math.min(currentPage * itemsPerPage, filteredTransactions().length)} of
					{filteredTransactions().length} results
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

