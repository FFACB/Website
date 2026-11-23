<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
</script>

<Seo
	title="Page introuvable | FFACB"
	description="La page demandée n'existe pas ou a été déplacée."
/>

<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>

<div
	class="w-full h-[calc(100vh-112px)] flex flex-col justify-end items-start relative shadow-inner"
>
	<div class="swiper w-full h-full !absolute">
		<div class="swiper-wrapper">
			<div class="swiper-slide">
				<img width="1440" height="1080"
					class="w-full h-full object-cover bg-cover"
					src="/images/aa13a171-ec01-489e-bd5d-36032fb5352b.jpg?width=1920&height=1080"
					alt="federation"
				/>
			</div>
			<div class="swiper-slide">
				<img width="1440" height="1080"
					class="w-full h-full object-cover bg-cover"
					src="/images/a43316f9-262f-4e9a-a04b-05f565335047.jpg?width=1920&height=1080"
					alt="federation"
				/>
			</div>
			<div class="swiper-slide">
				<img width="1620" height="1080"
					class="w-full h-full object-cover bg-cover"
					src="/images/ext2OK.jpg?width=1920&height=1080"
					alt="federation"
				/>
			</div>
			<div class="swiper-slide">
				<img width="1620" height="1080"
					class="w-full h-full object-cover bg-cover"
					src="/images/DSC03-6-scaled.jpg?width=1920&height=1080"
					alt="federation"
				/>
			</div>
			<div class="swiper-slide">
				<img width="1152" height="864"
					class="w-full h-full object-cover bg-cover"
					src="/images/-18564146_IMG_20230406_150627_6647277_resized.jpg?width=1920&height=1080"
					alt="federation"
				/>
			</div>
		</div>
	</div>
	<div class="swiper-pagination-home swiper-pagination"></div>

	<div
		class="relative sm:ml-32 ml-0 flex h-[95%] flex-col sm:w-2/5 w-full justify-end items-center overflow-hidden"
	>
		<img width="240" height="543"
			class="absolute w-full top-0 z-10 sm:block hidden"
			alt="background"
			src="/images/pictos/FFACB_formebleu.svg"
		/>
		<div class="z-10 p-16 flex flex-col justify-center">
			<h1 class="w-full h1-white font-extrabold mb-8">
				La Féderation Française des artisans Coopérateurs du Bâtiment
			</h1>
		</div>
	</div>
</div>
