<script lang="ts">
	import Card from '$lib/components/ui/Card.svelte';
	import TransactionChart from '$lib/components/charts/TransactionChart.svelte';
	import MultiSelect from '$lib/components/ui/MultiSelect.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import type { PeriodType } from '$lib/types';
	import { mockStores, mockTransactions, getChartData, mockUsers } from '$lib/data/mockData';
	import { TrendingUp, Receipt, Store, Users, Clock } from 'lucide-svelte';
	import { goto } from '$app/navigation';

	let selectedPeriod = $state<PeriodType>('week');
	let selectedStores = $state<string[]>([]);
	let showAllStores = $state(true);

	const storeOptions = mockStores.map((store) => ({
		id: store.id,
		label: store.name
	}));

	const chartData = $derived.by(() => {
		const storeIds = showAllStores ? undefined : selectedStores;
		const data = getChartData(selectedPeriod, storeIds);
		console.log('Dashboard: Chart data generated', { period: selectedPeriod, storeIds, dataLength: data.length, sample: data[0] });
		return data;
	});

	const totalTransactions = $derived.by(() => {
		const filtered = showAllStores
			? mockTransactions
			: mockTransactions.filter((t) => selectedStores.includes(t.storeId));
		return filtered.length;
	});

	const totalRevenue = $derived.by(() => {
		const filtered = showAllStores
			? mockTransactions.filter((t) => t.status === 'paid')
			: mockTransactions.filter(
					(t) => t.status === 'paid' && selectedStores.includes(t.storeId)
				);
		return filtered.reduce((sum, t) => sum + t.totalAmount, 0);
	});

	const totalStores = $derived(mockStores.filter((s) => s.status === 'active').length);
	const totalUsersCount = $derived(mockUsers.filter((u) => u.status === 'active').length);

	const recentTransactions = $derived.by(() =>
		mockTransactions
			.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
			.slice(0, 10)
	);

	function formatCurrency(amount: number) {
		return new Intl.NumberFormat('en-US', {
			style: 'currency',
			currency: 'USD',
			minimumFractionDigits: 2
		}).format(amount);
	}

	function getStatusVariant(status: string) {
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

	function formatTime(dateString: string) {
		const date = new Date(dateString);
		const now = new Date();
		const diffMs = now.getTime() - date.getTime();
		const diffMins = Math.floor(diffMs / 60000);
		const diffHours = Math.floor(diffMs / 3600000);
		const diffDays = Math.floor(diffMs / 86400000);

		if (diffMins < 1) return 'Just now';
		if (diffMins < 60) return `${diffMins}m ago`;
		if (diffHours < 24) return `${diffHours}h ago`;
		if (diffDays < 7) return `${diffDays}d ago`;
		return date.toLocaleDateString('id-ID');
	}
</script>

<svelte:head>
	<title>Dashboard - Sample</title>
</svelte:head>

<div class="space-y-6">
	<!-- Summary Cards -->
	<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
		<Card>
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm text-gray-600 mb-1">Total Revenue</p>
					<p class="text-2xl font-bold text-gray-900">{formatCurrency(totalRevenue)}</p>
				</div>
				<div class="p-3 bg-primary-100 rounded-lg">
					<TrendingUp class="w-6 h-6 text-primary-600" />
				</div>
			</div>
		</Card>

		<Card>
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm text-gray-600 mb-1">Total Transactions</p>
					<p class="text-2xl font-bold text-gray-900">{totalTransactions}</p>
				</div>
				<div class="p-3 bg-blue-100 rounded-lg">
					<Receipt class="w-6 h-6 text-blue-600" />
				</div>
			</div>
		</Card>

		<Card>
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm text-gray-600 mb-1">Total Stores</p>
					<p class="text-2xl font-bold text-gray-900">{totalStores}</p>
				</div>
				<div class="p-3 bg-green-100 rounded-lg">
					<Store class="w-6 h-6 text-green-600" />
				</div>
			</div>
		</Card>

		<Card>
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm text-gray-600 mb-1">Total Users</p>
					<p class="text-2xl font-bold text-gray-900">{totalUsersCount}</p>
				</div>
				<div class="p-3 bg-purple-100 rounded-lg">
					<Users class="w-6 h-6 text-purple-600" />
				</div>
			</div>
		</Card>
	</div>

	<!-- Chart Section -->
	<Card title="Total Transaction Revenue">
		<div class="space-y-4">
			<!-- Filters -->
			<div class="flex flex-wrap gap-4 items-end">
				<div class="min-w-[150px]">
					<label for="period-select" class="block text-sm font-medium text-gray-700 mb-1">Period</label>
					<select
						id="period-select"
						class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
						bind:value={selectedPeriod}
					>
						<option value="day">Day</option>
						<option value="week">Week</option>
						<option value="month">Month</option>
						<option value="year">Year</option>
					</select>
				</div>

				<div class="flex items-center gap-2">
					<input
						type="checkbox"
						id="allStores"
						bind:checked={showAllStores}
						class="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
					/>
					<label for="allStores" class="text-sm text-gray-700">All Stores</label>
				</div>

				{#if !showAllStores}
					<div class="flex-1 min-w-[250px]">
						<label for="store-select" class="block text-sm font-medium text-gray-700 mb-1">Select Stores</label>
						<MultiSelect id="store-select" options={storeOptions} bind:selected={selectedStores} />
					</div>
				{/if}
			</div>

			<!-- Chart -->
			<div class="mt-6">
				{#if chartData && chartData.length > 0}
					<TransactionChart data={chartData} period={selectedPeriod} chartType="area" />
				{:else}
					<div class="flex items-center justify-center h-[350px] text-gray-500">
						Loading chart data...
					</div>
				{/if}
			</div>
		</div>
	</Card>

	<!-- Recent Activity Panel -->
	<Card title="Recent Activity">
		<div class="space-y-4">
			<div class="overflow-x-auto">
				<table class="min-w-full divide-y divide-gray-200">
					<thead class="bg-gray-50">
						<tr>
							<th
								class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
							>
								Transaction ID
							</th>
							<th
								class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
							>
								Store
							</th>
							<th
								class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
							>
								Customer
							</th>
							<th
								class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
							>
								Amount
							</th>
							<th
								class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
							>
								Status
							</th>
							<th
								class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
							>
								Time
							</th>
						</tr>
					</thead>
					<tbody class="bg-white divide-y divide-gray-200">
						{#each recentTransactions as transaction}
							<tr
								class="hover:bg-gray-50 cursor-pointer"
								onclick={() => goto(`/transactions?detail=${transaction.id}`)}
							>
								<td class="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
									{transaction.id}
								</td>
								<td class="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
									{transaction.storeName}
								</td>
								<td class="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
									{transaction.userName}
								</td>
								<td class="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
									{formatCurrency(transaction.totalAmount)}
								</td>
								<td class="px-4 py-3 whitespace-nowrap">
									<Badge variant={getStatusVariant(transaction.status)}>
										{transaction.status}
									</Badge>
								</td>
								<td class="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
									<div class="flex items-center gap-1">
										<Clock class="w-3 h-3" />
										{formatTime(transaction.createdAt)}
									</div>
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
			<div class="pt-4 border-t border-gray-200">
				<a
					href="/transactions"
					class="text-sm text-primary-600 hover:text-primary-700 font-medium"
				>
					View all transactions →
				</a>
			</div>
		</div>
	</Card>
</div>
