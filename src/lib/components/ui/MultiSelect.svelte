<script lang="ts">
	import { ChevronDown, X } from 'lucide-svelte';

	interface Option {
		id: string;
		label: string;
	}

	let {
		id,
		options = $bindable(),
		selected = $bindable(),
		placeholder = 'Select options...',
		class: className = ''
	} = $props<{
		id?: string;
		options: Option[];
		selected: string[];
		placeholder?: string;
		class?: string;
	}>();

	let isOpen = $state(false);
	let searchQuery = $state('');

	const filteredOptions = $derived(
		options.filter(
			(opt) =>
				!selected.includes(opt.id) &&
				opt.label.toLowerCase().includes(searchQuery.toLowerCase())
		)
	);

	const selectedLabels = $derived(
		selected.map((id) => options.find((opt) => opt.id === id)?.label || id)
	);

	function toggleOption(id: string) {
		if (selected.includes(id)) {
			selected = selected.filter((s) => s !== id);
		} else {
			selected = [...selected, id];
		}
	}

	function removeOption(id: string) {
		selected = selected.filter((s) => s !== id);
	}

	function handleClickOutside(event: MouseEvent) {
		const target = event.target as HTMLElement;
		if (!target.closest('.multi-select-container')) {
			isOpen = false;
		}
	}
</script>

<svelte:window onclick={handleClickOutside} />

<div class="multi-select-container relative {className}">
	<button
		type="button"
		id={id}
		class="w-full min-h-[42px] px-3 py-2 text-left bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 flex items-center justify-between gap-2 flex-wrap"
		onclick={() => (isOpen = !isOpen)}
	>
		<div class="flex-1 flex flex-wrap gap-1">
			{#if selected.length === 0}
				<span class="text-gray-500">{placeholder}</span>
			{:else}
				{#each selectedLabels as label, index}
					<span
						class="inline-flex items-center gap-1 px-2 py-1 bg-primary-100 text-primary-800 rounded text-sm"
					>
						{label}
						<span
							role="button"
							tabindex="0"
							class="hover:text-primary-900 cursor-pointer"
							onclick={(e) => {
								e.stopPropagation();
								removeOption(selected[index]);
							}}
							onkeydown={(e) => {
								if (e.key === 'Enter' || e.key === ' ') {
									e.preventDefault();
									e.stopPropagation();
									removeOption(selected[index]);
								}
							}}
						>
							<X class="w-3 h-3" />
						</span>
					</span>
				{/each}
			{/if}
		</div>
		<ChevronDown class="w-5 h-5 text-gray-400 flex-shrink-0" />
	</button>

	{#if isOpen}
		<div
			class="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-auto"
		>
			<div class="p-2 border-b border-gray-200">
				<input
					type="text"
					class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
					placeholder="Search..."
					bind:value={searchQuery}
				/>
			</div>
			<div class="py-1">
				{#if filteredOptions.length === 0}
					<div class="px-3 py-2 text-sm text-gray-500">No options found</div>
				{:else}
					{#each filteredOptions as option}
						<button
							type="button"
							class="w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
							onclick={() => toggleOption(option.id)}
						>
							{option.label}
						</button>
					{/each}
				{/if}
			</div>
		</div>
	{/if}
</div>

