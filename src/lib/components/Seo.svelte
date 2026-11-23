<script lang="ts">
	import { page } from '$app/state';
	import { SITE_URL } from '$lib/seo';

	interface Props {
		title: string;
		description: string;
	}

	let { title, description }: Props = $props();

	// L'URL canonique est celle de la page elle-même, sans paramètres d'URL.
	const canonical = $derived(SITE_URL + page.url.pathname);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<link rel="canonical" href={canonical} />
</svelte:head>
