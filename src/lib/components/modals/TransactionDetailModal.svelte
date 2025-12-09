<script lang="ts">
	import type { Transaction } from '$lib/types';
	import Badge from '$lib/components/ui/Badge.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import { X } from 'lucide-svelte';

	let {
		transaction,
		onClose
	} = $props<{
		transaction: Transaction | null;
		onClose: () => void;
	}>();

	function formatCurrency(amount: number) {
		return new Intl.NumberFormat('en-US', {
			style: 'currency',
			currency: 'USD',
			minimumFractionDigits: 2
		}).format(amount);
	}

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
</script>

{#if transaction}
	<div
		class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
		role="dialog"
		aria-modal="true"
		aria-labelledby="transaction-detail-title"
		onclick={(e) => {
			if (e.target === e.currentTarget) onClose();
		}}
		onkeydown={(e) => {
			if (e.key === 'Escape') onClose();
		}}
		tabindex="-1"
	>
		<div class="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
			<div class="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
				<h2 id="transaction-detail-title" class="text-xl font-semibold text-gray-900">Transaction Details</h2>
				<button
					onclick={onClose}
					class="p-2 hover:bg-gray-100 rounded-lg transition-colors"
				>
					<X class="w-5 h-5" />
				</button>
			</div>

			<div class="p-6 space-y-6">
				<!-- Transaction Info -->
				<div class="grid grid-cols-2 gap-4">
					<div>
						<div class="text-sm font-medium text-gray-500">Transaction ID</div>
						<p class="text-base text-gray-900 mt-1">{transaction.id}</p>
					</div>
					<div>
						<div class="text-sm font-medium text-gray-500">Status</div>
						<div class="mt-1">
							<Badge variant={getStatusVariant(transaction.status)}>
								{transaction.status}
							</Badge>
						</div>
					</div>
					<div>
						<div class="text-sm font-medium text-gray-500">Store</div>
						<p class="text-base text-gray-900 mt-1">{transaction.storeName}</p>
					</div>
					<div>
						<div class="text-sm font-medium text-gray-500">Customer</div>
						<p class="text-base text-gray-900 mt-1">{transaction.userName}</p>
					</div>
					<div>
						<div class="text-sm font-medium text-gray-500">Payment Method</div>
						<p class="text-base text-gray-900 mt-1">
							{transaction.paymentMethod.replace('_', ' ').toUpperCase()}
						</p>
					</div>
					<div>
						<div class="text-sm font-medium text-gray-500">Date & Time</div>
						<p class="text-base text-gray-900 mt-1">
							{new Date(transaction.createdAt).toLocaleString('id-ID')}
						</p>
					</div>
				</div>

				<!-- Products -->
				<div>
					<div class="text-sm font-medium text-gray-500 mb-3 block">Items</div>
					<div class="border border-gray-200 rounded-lg overflow-hidden">
						<table class="min-w-full divide-y divide-gray-200">
							<thead class="bg-gray-50">
								<tr>
									<th
										class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase"
									>
										Product
									</th>
									<th
										class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase"
									>
										Quantity
									</th>
									<th
										class="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase"
									>
										Price
									</th>
									<th
										class="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase"
									>
										Subtotal
									</th>
								</tr>
							</thead>
							<tbody class="bg-white divide-y divide-gray-200">
								{#each transaction.products as product}
									<tr>
										<td class="px-4 py-3 text-sm text-gray-900">{product.name}</td>
										<td class="px-4 py-3 text-sm text-gray-500">{product.quantity}</td>
										<td class="px-4 py-3 text-sm text-gray-500">
											{formatCurrency(product.price)}
										</td>
										<td class="px-4 py-3 text-sm font-medium text-gray-900 text-right">
											{formatCurrency(product.quantity * product.price)}
										</td>
									</tr>
								{/each}
							</tbody>
							<tfoot class="bg-gray-50">
								<tr>
									<td colspan="3" class="px-4 py-3 text-sm font-medium text-gray-900 text-right">
										Total
									</td>
									<td class="px-4 py-3 text-sm font-bold text-gray-900 text-right">
										{formatCurrency(transaction.totalAmount)}
									</td>
								</tr>
							</tfoot>
						</table>
					</div>
				</div>

				<div class="flex justify-end pt-4 border-t border-gray-200">
					<Button onclick={onClose}>Close</Button>
				</div>
			</div>
		</div>
	</div>
{/if}

