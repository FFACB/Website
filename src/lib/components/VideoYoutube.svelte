<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		id: string;
		titre: string;
	}

	let { id, titre }: Props = $props();

	// Lecture au clic, avec le son et les contrôles (les navigateurs interdisent la lecture
	// automatique avec le son), en boucle pour éviter l'écran de fin YouTube et ses suggestions.
	// enablejsapi permet de piloter le lecteur.
	const src = $derived(
		`https://www.youtube-nocookie.com/embed/${id}?controls=1&loop=1&playlist=${id}` +
			'&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&cc_load_policy=0&enablejsapi=1'
	);

	let lecteur: HTMLIFrameElement | null = $state(null);

	function envoyer(message: object) {
		lecteur?.contentWindow?.postMessage(JSON.stringify(message), '*');
	}

	// Les sous-titres YouTube (activés d'office selon les préférences du visiteur, et que
	// cc_load_policy=0 n'empêche pas) se superposeraient à ceux déjà incrustés dans la vidéo. On
	// retire le module de sous-titres à chaque démarrage de lecture (la boucle relance la vidéo).
	function masquerSousTitres() {
		envoyer({ event: 'command', func: 'unloadModule', args: ['captions'] });
		envoyer({ event: 'command', func: 'setOption', args: ['captions', 'track', {}] });
	}

	function surMessage(evenement: MessageEvent) {
		if (evenement.source !== lecteur?.contentWindow) return;

		let donnees: { event?: string; info?: unknown };
		try {
			donnees = JSON.parse(evenement.data);
		} catch {
			return;
		}

		const enLecture =
			(donnees.event === 'onStateChange' && donnees.info === 1) ||
			(donnees.event === 'infoDelivery' &&
				(donnees.info as { playerState?: number } | undefined)?.playerState === 1);

		if (donnees.event === 'onReady' || enLecture) masquerSousTitres();
	}

	// Abonnement aux évènements du lecteur une fois l'iframe chargée.
	function surChargement() {
		envoyer({ event: 'listening', id: 1, channel: 'widget' });
	}

	onMount(() => {
		window.addEventListener('message', surMessage);
		return () => window.removeEventListener('message', surMessage);
	});
</script>

<iframe
	bind:this={lecteur}
	class="absolute inset-0 w-full h-full"
	{src}
	title={titre}
	allow="autoplay; encrypted-media; picture-in-picture"
	loading="lazy"
	frameborder="0"
	onload={surChargement}
></iframe>
