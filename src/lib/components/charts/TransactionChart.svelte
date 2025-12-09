<script lang="ts">
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';
	import type { TransactionChartData, PeriodType } from '$lib/types';

	let {
		data,
		period,
		chartType = 'line'
	} = $props<{
		data: TransactionChartData[];
		period: PeriodType;
		chartType?: 'line' | 'bar' | 'area';
	}>();

	let chartElement = $state<HTMLDivElement | null>(null);
	let chartInstance = $state<any>(null);
	let ApexCharts = $state<any>(null);
	let isInitialized = $state(false);

	onMount(async () => {
		if (!browser) return;
		
		try {
			const ApexChartsModule = await import('apexcharts');
			ApexCharts = ApexChartsModule.default;
		} catch (error) {
			console.error('Failed to load ApexCharts:', error);
		}

		return () => {
			if (chartInstance) {
				chartInstance.destroy();
				chartInstance = null;
			}
		};
	});

	$effect(() => {
		if (!browser || !ApexCharts || !chartElement || isInitialized) return;
		if (!data || data.length === 0) return;

		const labels = data.map((d) => {
			const date = new Date(d.date);
			switch (period) {
				case 'day':
					return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
				case 'week':
				case 'month':
					return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
				case 'year':
					return date.toLocaleDateString('en-US', { month: 'short' });
				default:
					return date.toLocaleDateString();
			}
		});

		const chartSeries = [
			{
				name: 'Revenue',
				data: data.map((d) => d.amount)
			},
			{
				name: 'Transactions',
				data: data.map((d) => d.transactions)
			}
		];

		const chartOptions = {
			chart: {
				type: chartType,
				height: 350,
				toolbar: {
					show: true
				},
				zoom: {
					enabled: true
				}
			},
			dataLabels: {
				enabled: false
			},
			stroke: {
				curve: 'smooth',
				width: 2
			},
			xaxis: {
				categories: labels,
				labels: {
					style: {
						colors: '#6B7280'
					}
				}
			},
			grid: {
				borderColor: '#E5E7EB'
			},
			colors: ['#4C5424', '#9DA673'],
			fill: {
				type: 'gradient',
				gradient: {
					shadeIntensity: 1,
					opacityFrom: 0.7,
					opacityTo: 0.3,
					stops: [0, 90, 100]
				}
			},
			tooltip: {
				theme: 'light',
				y: {
					formatter: (val: number, opts: any) => {
						if (opts.seriesIndex === 0) {
							return new Intl.NumberFormat('en-US', {
								style: 'currency',
								currency: 'USD',
								minimumFractionDigits: 2
							}).format(val);
						}
						return `${val} transactions`;
					}
				}
			},
			yaxis: [
				{
					labels: {
						style: {
							colors: '#6B7280'
						},
						formatter: (val: number) => {
							if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
							if (val >= 1000) return `$${(val / 1000).toFixed(0)}K`;
							return `$${val.toFixed(2)}`;
						}
					},
					title: {
						text: 'Revenue (USD)',
						style: {
							color: '#6B7280'
						}
					}
				},
				{
					opposite: true,
					labels: {
						style: {
							colors: '#6B7280'
						}
					},
					title: {
						text: 'Transactions',
						style: {
							color: '#6B7280'
						}
					}
				}
			],
			series: chartSeries
		};

		chartInstance = new ApexCharts(chartElement, chartOptions);
		chartInstance.render();
		isInitialized = true;
	});

	$effect(() => {
		if (!chartInstance || !data || data.length === 0) return;

		const labels = data.map((d) => {
			const date = new Date(d.date);
			switch (period) {
				case 'day':
					return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
				case 'week':
				case 'month':
					return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
				case 'year':
					return date.toLocaleDateString('en-US', { month: 'short' });
				default:
					return date.toLocaleDateString();
			}
		});

		const newSeries = [
			{
				name: 'Revenue',
				data: data.map((d) => d.amount)
			},
			{
				name: 'Transactions',
				data: data.map((d) => d.transactions)
			}
		];

		chartInstance.updateSeries(newSeries);
		chartInstance.updateOptions({
			xaxis: {
				categories: labels
			},
			chart: {
				type: chartType
			}
		});
	});
</script>

{#if browser && ApexCharts}
	<div bind:this={chartElement} class="w-full" style="min-height: 350px;"></div>
	{#if !data || data.length === 0}
		<div class="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75 text-gray-500">
			No data available
		</div>
	{/if}
{:else}
	<div class="flex items-center justify-center h-[350px] text-gray-500">Loading chart...</div>
{/if}
