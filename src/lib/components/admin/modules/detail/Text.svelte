<script lang="ts">
	import type { FormEventHandler } from 'svelte/elements';

	interface Props {
		name: string;
		identifier: string;
		value?: string;
		aide?: string;
		oninput?: FormEventHandler<HTMLInputElement>;
	}

	let { name, identifier, value = '', aide = '', oninput = undefined }: Props = $props();
</script>

<label class="label mb-4" for={identifier}>
	<span class="ml-3 font-semibold">{name}</span>
	<input
		class="input"
		id={identifier}
		name={identifier}
		{value}
		{oninput}
		contenteditable="true"
		type="text"
	/>
	{#if aide}
		<span class="block ml-3 text-sm opacity-75">{aide}</span>
	{/if}
</label>
