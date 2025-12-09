<script lang="ts">
	import PaymentTable from '$lib/components/tables/PaymentTable.svelte';
	import WithdrawalTable from '$lib/components/tables/WithdrawalTable.svelte';
	import Card from '$lib/components/ui/Card.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import MultiSelect from '$lib/components/ui/MultiSelect.svelte';
	import { mockPayments, mockWithdrawals, mockStores } from '$lib/data/mockData';
	import { DollarSign, ArrowDown, Clock, Download } from 'lucide-svelte';

	let selectedStores = $state<string[]>([]);
	let showAllStores = $state(true);

	const storeOptions = mockStores.map((store) => ({
		id: store.id,
		label: store.name
	}));

	const filteredPayments = $derived.by(() => {
		if (showAllStores) {
			return mockPayments || [];
		}
		return (mockPayments || []).filter((p) => selectedStores.includes(p.storeId));
	});

	const filteredWithdrawals = $derived.by(() => {
		if (showAllStores) {
			return mockWithdrawals || [];
		}
		return (mockWithdrawals || []).filter((w) => selectedStores.includes(w.storeId));
	});

	const totalPayments = $derived.by(() => {
		const payments = filteredPayments;
		if (!payments || payments.length === 0) return 0;
		return payments.reduce((sum, p) => {
			const amount = Number(p.amount) || 0;
			return sum + amount;
		}, 0);
	});

	const totalWithdrawals = $derived.by(() => {
		const withdrawals = filteredWithdrawals;
		if (!withdrawals || withdrawals.length === 0) return 0;
		return withdrawals
			.filter((w) => w.status === 'completed')
			.reduce((sum, w) => {
				const amount = Number(w.amount) || 0;
				return sum + amount;
			}, 0);
	});

	const pendingWithdrawals = $derived.by(() => {
		const withdrawals = filteredWithdrawals;
		if (!withdrawals || withdrawals.length === 0) return 0;
		return withdrawals
			.filter((w) => w.status === 'pending' || w.status === 'approved')
			.reduce((sum, w) => {
				const amount = Number(w.amount) || 0;
				return sum + amount;
			}, 0);
	});

	function formatCurrency(amount: number) {
		const validAmount = Number(amount) || 0;
		if (isNaN(validAmount) || !isFinite(validAmount)) {
			return '$0.00';
		}
		return new Intl.NumberFormat('en-US', {
			style: 'currency',
			currency: 'USD',
			minimumFractionDigits: 2
		}).format(validAmount);
	}

	function exportToCSV(data: any[], filename: string, headers: string[]) {
		const csvContent = [
			headers.join(','),
			...data.map((row) => headers.map((header) => `"${row[header] || ''}"`).join(','))
		].join('\n');

		const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
		const link = document.createElement('a');
		const url = URL.createObjectURL(blob);
		link.setAttribute('href', url);
		link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
		link.style.visibility = 'hidden';
		document.body.appendChild(link);
		link.click();
		document.body.removeChild(link);
	}

	function exportPayments() {
		const payments = filteredPayments.map((p) => ({
			'Payment ID': p.id,
			Store: p.storeName,
			Amount: p.amount,
			'Payment Method': p.paymentMethod,
			'Transaction ID': p.transactionId,
			Date: new Date(p.date).toLocaleString('id-ID'),
			Status: p.status
		}));
		exportToCSV(
			payments,
			'payments',
			['Payment ID', 'Store', 'Amount', 'Payment Method', 'Transaction ID', 'Date', 'Status']
		);
	}

	function exportWithdrawals() {
		const withdrawals = filteredWithdrawals.map((w) => ({
			'Withdrawal ID': w.id,
			Store: w.storeName,
			Amount: w.amount,
			'Bank Name': w.bankDetails.bankName,
			'Account Number': w.bankDetails.accountNumber,
			'Account Name': w.bankDetails.accountName,
			'Request Date': new Date(w.requestDate).toLocaleString('id-ID'),
			'Processed Date': w.processedDate ? new Date(w.processedDate).toLocaleString('id-ID') : '-',
			Status: w.status
		}));
		exportToCSV(
			withdrawals,
			'withdrawals',
			[
				'Withdrawal ID',
				'Store',
				'Amount',
				'Bank Name',
				'Account Number',
				'Account Name',
				'Request Date',
				'Processed Date',
				'Status'
			]
		);
	}
</script>

<svelte:head>
	<title>Finance - Sample</title>
</svelte:head>

<div class="space-y-6">
	<!-- Summary Cards -->
	<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
		<Card>
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm text-gray-600 mb-1">Total Payments</p>
					<p class="text-2xl font-bold text-gray-900">{formatCurrency(totalPayments)}</p>
				</div>
				<div class="p-3 bg-green-100 rounded-lg">
					<DollarSign class="w-6 h-6 text-green-600" />
				</div>
			</div>
		</Card>

		<Card>
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm text-gray-600 mb-1">Total Withdrawals</p>
					<p class="text-2xl font-bold text-gray-900">{formatCurrency(totalWithdrawals)}</p>
				</div>
				<div class="p-3 bg-blue-100 rounded-lg">
					<ArrowDown class="w-6 h-6 text-blue-600" />
				</div>
			</div>
		</Card>

		<Card>
			<div class="flex items-center justify-between">
				<div>
					<p class="text-sm text-gray-600 mb-1">Pending Withdrawals</p>
					<p class="text-2xl font-bold text-gray-900">{formatCurrency(pendingWithdrawals)}</p>
				</div>
				<div class="p-3 bg-yellow-100 rounded-lg">
					<Clock class="w-6 h-6 text-yellow-600" />
				</div>
			</div>
		</Card>
	</div>

	<!-- Store Filter -->
	<Card>
		<div class="flex items-center gap-4 mb-4">
			<div class="flex items-center gap-2">
				<input
					type="checkbox"
					id="allStoresFinance"
					bind:checked={showAllStores}
					class="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
				/>
				<label for="allStoresFinance" class="text-sm text-gray-700">All Stores</label>
			</div>

			{#if !showAllStores}
				<div class="flex-1 max-w-md">
					<MultiSelect options={storeOptions} bind:selected={selectedStores} />
				</div>
			{/if}
		</div>
	</Card>

	<!-- Payments Table -->
	<Card>
		<div class="flex items-center justify-between mb-4">
			<h2 class="text-xl font-semibold text-gray-900">Payments Received</h2>
			<Button onclick={exportPayments} variant="outline" size="sm">
				<Download class="w-4 h-4 mr-2" />
				Export CSV
			</Button>
		</div>
		<PaymentTable
			payments={filteredPayments}
			selectedStores={showAllStores ? undefined : selectedStores}
		/>
	</Card>

	<!-- Withdrawals Table -->
	<Card>
		<div class="flex items-center justify-between mb-4">
			<h2 class="text-xl font-semibold text-gray-900">Withdrawals</h2>
			<Button onclick={exportWithdrawals} variant="outline" size="sm">
				<Download class="w-4 h-4 mr-2" />
				Export CSV
			</Button>
		</div>
		<WithdrawalTable
			withdrawals={filteredWithdrawals}
			selectedStores={showAllStores ? undefined : selectedStores}
		/>
	</Card>
</div>

