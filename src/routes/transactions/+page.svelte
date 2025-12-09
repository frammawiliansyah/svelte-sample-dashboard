<script lang="ts">
	import { page } from '$app/stores';
	import TransactionTable from '$lib/components/tables/TransactionTable.svelte';
	import TransactionDetailModal from '$lib/components/modals/TransactionDetailModal.svelte';
	import MultiSelect from '$lib/components/ui/MultiSelect.svelte';
	import Card from '$lib/components/ui/Card.svelte';
	import type { Transaction } from '$lib/types';
	import { mockTransactions, mockStores } from '$lib/data/mockData';
	import { onMount } from 'svelte';

	let selectedStores = $state<string[]>([]);
	let showAllStores = $state(true);
	let startDate = $state('');
	let endDate = $state('');
	let selectedTransaction = $state<Transaction | null>(null);
	let showModal = $state(false);

	const storeOptions = mockStores.map((store) => ({
		id: store.id,
		label: store.name
	}));

	onMount(() => {
		const end = new Date();
		const start = new Date();
		start.setDate(start.getDate() - 30);
		endDate = end.toISOString().split('T')[0];
		startDate = start.toISOString().split('T')[0];

		const detailId = $page.url.searchParams.get('detail');
		if (detailId) {
			const transaction = mockTransactions.find((t) => t.id === detailId);
			if (transaction) {
				selectedTransaction = transaction;
				showModal = true;
			}
		}
	});

	const filteredTransactions = $derived(() => {
		let filtered = mockTransactions;

		if (!showAllStores && selectedStores.length > 0) {
			filtered = filtered.filter((t) => selectedStores.includes(t.storeId));
		}

		if (startDate) {
			const start = new Date(startDate);
			filtered = filtered.filter((t) => new Date(t.createdAt) >= start);
		}
		if (endDate) {
			const end = new Date(endDate);
			end.setHours(23, 59, 59, 999);
			filtered = filtered.filter((t) => new Date(t.createdAt) <= end);
		}

		return filtered;
	});

	function handleTransactionClick(transaction: Transaction) {
		selectedTransaction = transaction;
		showModal = true;
	}

	function handleCloseModal() {
		showModal = false;
		selectedTransaction = null;
	}
</script>

<svelte:head>
	<title>Transactions - Sample</title>
</svelte:head>

<div class="space-y-6">
	<Card>
		<div class="space-y-4">
			<div class="flex items-center justify-between">
				<h2 class="text-xl font-semibold text-gray-900">Transaction Details</h2>
			</div>

			<div class="space-y-4">
				<!-- Date Range Filter -->
				<div class="flex flex-wrap gap-4 items-end">
					<div class="min-w-[150px]">
						<label for="start-date" class="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
						<input
							id="start-date"
							type="date"
							bind:value={startDate}
							class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
						/>
					</div>
					<div class="min-w-[150px]">
						<label for="end-date" class="block text-sm font-medium text-gray-700 mb-1">End Date</label>
						<input
							id="end-date"
							type="date"
							bind:value={endDate}
							class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
						/>
					</div>
				</div>

				<!-- Store Filter -->
				<div class="flex items-center gap-4">
					<div class="flex items-center gap-2">
						<input
							type="checkbox"
							id="allStoresTransactions"
							bind:checked={showAllStores}
							class="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
						/>
						<label for="allStoresTransactions" class="text-sm text-gray-700">All Stores</label>
					</div>

					{#if !showAllStores}
						<div class="flex-1 max-w-md">
							<MultiSelect options={storeOptions} bind:selected={selectedStores} />
						</div>
					{/if}
				</div>

				<TransactionTable
					transactions={filteredTransactions()}
					selectedStores={showAllStores ? undefined : selectedStores}
					onTransactionClick={handleTransactionClick}
				/>
			</div>
		</div>
	</Card>
</div>

{#if showModal}
	<TransactionDetailModal transaction={selectedTransaction} onClose={handleCloseModal} />
{/if}

