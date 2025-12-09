<script lang="ts">
	import type { Payment } from '$lib/types';
	import Badge from '$lib/components/ui/Badge.svelte';

	let {
		payments = $bindable(),
		selectedStores = $bindable()
	} = $props<{
		payments: Payment[];
		selectedStores?: string[];
	}>();

	let searchQuery = $state('');
	let statusFilter = $state<string>('all');
	let paymentMethodFilter = $state<string>('all');
	let currentPage = $state(1);
	const itemsPerPage = 10;

	const filteredPayments = $derived(() => {
		let filtered = payments;

		if (selectedStores && selectedStores.length > 0) {
			filtered = filtered.filter((p) => selectedStores.includes(p.storeId));
		}

		if (searchQuery) {
			const query = searchQuery.toLowerCase();
			filtered = filtered.filter(
				(p) =>
					p.id.toLowerCase().includes(query) ||
					p.storeName.toLowerCase().includes(query) ||
					p.transactionId.toLowerCase().includes(query)
			);
		}

		if (statusFilter !== 'all') {
			filtered = filtered.filter((p) => p.status === statusFilter);
		}

		if (paymentMethodFilter !== 'all') {
			filtered = filtered.filter((p) => p.paymentMethod === paymentMethodFilter);
		}

		return filtered;
	});

	const paginatedPayments = $derived(() => {
		const start = (currentPage - 1) * itemsPerPage;
		return filteredPayments().slice(start, start + itemsPerPage);
	});

	const totalPages = $derived(Math.ceil(filteredPayments().length / itemsPerPage));

	function getStatusVariant(status: Payment['status']) {
		switch (status) {
			case 'completed':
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
			<label for="payment-search" class="block text-sm font-medium text-gray-700 mb-1">Search</label>
			<input
				id="payment-search"
				type="text"
				class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
				placeholder="Search payments..."
				bind:value={searchQuery}
			/>
		</div>
		<div class="min-w-[150px]">
			<label for="payment-status" class="block text-sm font-medium text-gray-700 mb-1">Status</label>
			<select
				id="payment-status"
				class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
				bind:value={statusFilter}
			>
				<option value="all">All Status</option>
				<option value="completed">Completed</option>
				<option value="pending">Pending</option>
				<option value="failed">Failed</option>
			</select>
		</div>
		<div class="min-w-[150px]">
			<label for="payment-method" class="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
			<select
				id="payment-method"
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
							Invoice ID
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Store
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Amount Received
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Payment Method
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Transaction ID
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Date
						</th>
						<th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Status
						</th>
					</tr>
				</thead>
				<tbody class="bg-white divide-y divide-gray-200">
					{#each paginatedPayments() as payment}
						<tr class="hover:bg-gray-50">
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.id}</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
								{payment.storeName}
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
								{formatCurrency(payment.amount)}
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
								{payment.paymentMethod.replace('_', ' ').toUpperCase()}
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
								{payment.transactionId}
							</td>
							<td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
								{new Date(payment.date).toLocaleString('id-ID')}
							</td>
							<td class="px-6 py-4 whitespace-nowrap">
								<Badge variant={getStatusVariant(payment.status)}>{payment.status}</Badge>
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
					{Math.min(currentPage * itemsPerPage, filteredPayments().length)} of
					{filteredPayments().length} results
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

