<script lang="ts">
	let { title, class: className = '', children } = $props<{
		title?: string;
		class?: string;
		children?: import('svelte').Snippet;
	}>();
</script>

<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 {className}">
	{#if title}
		<h3 class="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
	{/if}
	{@render children()}
</div>

