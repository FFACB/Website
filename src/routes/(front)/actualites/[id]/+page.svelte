<script lang="ts">
	import Reader from '$lib/components/editor/Reader.svelte';
	import Seo from '$lib/components/Seo.svelte';

	export let data;
	const { actualite , pictureAsset} = data;

	// Description de la page : le résumé de l'article, coupé à 160 caractères sans couper un mot.
	function resumer(texte: string, max = 160): string {
		const propre = texte.replace(/\s+/g, ' ').trim();
		if (propre.length <= max) return propre;
		return propre.slice(0, propre.lastIndexOf(' ', max - 1)) + '…';
	}
</script>

<Seo
	title="{actualite?.titre ?? 'Actualité'} | FFACB"
	description={resumer(actualite?.description ?? '')}
/>

<div class="bg-white">

    <div class="flex flex-col justify-center items-center p-16 sm:pr-48 sm:pl-48 pb-48">

        <h1 class="h2-blue font-bold text-center mb-16">
            {actualite?.titre}
        </h1>

        <img src="{pictureAsset?.path}" alt="article" class="w-full h-3/4 object-cover bg-cover rounded-3xl" />

        <p class="font-semibold text-start w-full mt-16">
            {actualite?.description}
        </p>

        <div class="w-full text-start mt-8">
            <Reader contenu={actualite?.contenu ?? ''} />
        </div>
        
    </div>

</div>
