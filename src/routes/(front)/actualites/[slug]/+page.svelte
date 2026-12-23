<script lang="ts">
	import Reader from '$lib/components/editor/Reader.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { vignette } from '$lib/client/utils/image';

	export let data;
	$: ({ actualite, pictureAsset } = data);

	// Description de la page : le résumé de l'article, coupé à 160 caractères sans couper un mot.
	function resumer(texte: string, max = 160): string {
		const propre = texte.replace(/\s+/g, ' ').trim();
		if (propre.length <= max) return propre;
		return propre.slice(0, propre.lastIndexOf(' ', max - 1)) + '…';
	}
</script>

<Seo
	title="{actualite.titre} | FFACB"
	description={resumer(actualite.description)}
/>

<!-- Recrée l'article quand on passe directement d'une actualité à une autre (liens du footer). -->
{#key actualite.id}
<div class="bg-white">

    <div class="flex flex-col justify-center items-center p-16 sm:pr-48 sm:pl-48 pb-48">

        <h1 class="h2-blue font-bold text-center mb-16">
            {actualite.titre}
        </h1>

        {#if pictureAsset}
            <!-- 1200 px demandés pour 600 affichés : l'image reste nette sur les écrans haute densité. -->
            <img
                src={vignette(pictureAsset.path, 1200, 1200)}
                alt="article"
                class="w-auto h-auto max-w-[min(100%,600px)] max-h-[600px] rounded-3xl"
            />
        {/if}

        <p class="font-semibold text-start w-full mt-16">
            {actualite.description}
        </p>

        <div class="w-full text-start mt-8">
            <Reader contenu={actualite.contenu} />
        </div>
        
    </div>

</div>
{/key}
