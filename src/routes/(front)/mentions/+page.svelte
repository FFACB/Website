<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	export let data;
	const { mentionsLegales } = data;
</script>

<Seo
	title="Mentions légales et confidentialité | FFACB"
	description="Mentions légales du site ffacb.fr et politique de protection des données personnelles."
/>

<div class="bg-white w-full">
	<div class="mentions">
		<h1>Mentions légales</h1>

		<h2>1. Éditeur du site</h2>
		<p>
			FFACB – Fédération Française des artisans Coopérateurs du Bâtiment, association loi 1901.<br
			/>
			SIRET : 350 715 900 0048 – Code APE : 9499 Z – Récépissé de déclaration : RNA n° W923000233 (Sous-préfecture
			de Boulogne-Billancourt) – ORIAS : 09050316.<br />
			Siège social : 3 bis avenue de Sainte Foy, 24500 Eymet, France.<br />
			Contact : 05 53 23 55 70 – <a href="mailto:infos@ffacb.com">infos@ffacb.com</a>.
		</p>

		<h2>1.2 Direction de la publication</h2>
		<p>Directeur de la publication : Didier FABIGNON, Président de la FFACB.</p>

		<h2>1.3 Hébergement</h2>
		<p>
			Fournisseur d'hébergement : O2Switch<br />
			Adresse : CHE DES PARDIAUX 63000 CLERMONT FERRAND<br />
			Téléphone : 04 44 44 60 40
		</p>

		<h2>1.4 Conception et maintenance</h2>
		<p>
			Prestataire conception : GVVInfo<br />
			Adresse : 1 Rue Saint-Paul Annecy 74960<br />
			Site internet : <a href="https://www.guillian.net/">https://www.guillian.net/</a><br>
			Prestataire maintenance : Sogo Com<br />
			Adresse : Immeuble l'Opale, 356 CR dit de Chavanne, 74330 Poisy<br>
			Site internet : <a href="https://www.sogocom.fr/">https://www.sogocom.fr/</a>
		</p>

		<h2>1.5 Contact</h2>
		<p>
			Pour toute question, envoyez-nous un mail à <a href="mailto:infos@ffacb.com"
				>infos@ffacb.com</a
			>
		</p>

		<h2>1.6 Signalement de contenu illicite</h2>
		<p>
			Tout signalement peut être adressé par mail à <a href="mailto:infos@ffacb.com"
				>infos@ffacb.com</a
			>.<br />
			La FFACB ne peut être tenue responsable des contenus, informations ou publications (textes, images,
			vidéos, commentaires, etc.) diffusés par les coopératives adhérentes sur leurs sites internet ou
			leurs comptes personnels sur les réseaux sociaux, ces derniers étant édités et administrés sous
			leur entière responsabilité.
		</p>

		<h2>1.7 Données personnelles et cookies</h2>
		<p>
			Pour en savoir plus sur nos traitements de données et vos droits, consultez notre <a
				href="#politique-confidentialite">Politique de confidentialité</a
			>
			et notre <a href="#politique-cookies">Politique cookies</a> ci-après.
		</p>

		<h1 id="politique-confidentialite">Politique de confidentialité (RGPD)</h1>

		<h2>2.1 Responsable de traitement et DPO</h2>
		<p>
			Responsable : FFACB – Fédération Française des artisans Coopérateurs du Bâtiment, 3 bis avenue
			de Sainte Foy, 24500 Eymet, France ; contact : <a href="mailto:infos@ffacb.com"
				>infos@ffacb.com</a
			>.<br />
			Déléguée à la protection des données (DPO) : Elodie GICQUEL –
			<a href="mailto:egicquel@ffacb.com">egicquel@ffacb.com</a>.
		</p>

		<h2>2.2 Finalités et bases légales</h2>
		<ul>
			<li>Exploitation, sécurité et maintenance du site : intérêt légitime.</li>
			<li>Mesure d'audience (analytics non exemptés) : consentement.</li>
			<li>Affichage de vidéos YouTube : consentement.</li>
			<li>Gestion du formulaire de contact : intérêt légitime.</li>
		</ul>
		<p>
			Les données personnelles collectées par la FFACB sont susceptibles d'être enregistrées dans sa
			base de données. L'ensemble des informations collectées via le formulaire de contact sont
			nécessaires à la gestion de votre dossier et au traitement de votre demande et seront
			principalement utilisées pour suivre votre dossier.
		</p>

		<h2>2.3 Données traitées et origine</h2>
		<p>
			Données d'identification et de contact (formulaire), données de navigation/traceurs
			(analytics/YouTube), journaux techniques ; certaines données peuvent provenir de services
			tiers intégrés (YouTube), sous réserve de votre consentement.
		</p>

		<h2>3.4 Destinataires et sous-traitants</h2>
		<p>
			Accès interne restreint ; sous-traitants techniques : hébergeur, mainteneur/formulaire,
			prestataire analytics et sécurité/infogérance, agissant sur instructions documentées et soumis
			à confidentialité et sécurité.<br />
			L'accès aux données personnelles est strictement limité aux employés et préposés de la FFACB, habilités
			à les traiter en raison de leurs fonctions. Les informations recueillies pourront éventuellement
			être communiquées à des tiers liés à l'entreprise par contrat pour l'exécution de tâches sous-traitées
			nécessaires à la gestion informatique des dossiers. Il est précisé que, dans le cadre de l'exécution
			de leurs prestations, les tiers n'ont qu'un accès limité aux données et ont l'obligation de les
			utiliser en conformité avec les dispositions de la législation applicable en matière de protection
			des données personnelles. En dehors des cas énoncés ci-dessus, l'entreprise s'engage à ne pas vendre,
			louer, céder ou donner accès à des tiers aux données sans consentement préalable du client, à moins
			d'y être contrainte en raison d'un motif légitime (obligation légale, lutte contre la fraude ou
			l'abus, exercice des droits de la défense, etc.).<br />
			Les destinataires des données sont intégralement situés au sein de l'Union européenne.
		</p>

		<h2>3.5 Durées de conservation</h2>
		<ul>
			<li>Formulaire de contact : durée nécessaire au traitement puis archivage limité.</li>
			<li>Journaux techniques et sécurité : durée proportionnée à la finalité de sécurité.</li>
			<li>Traceurs : selon la Politique cookies et la durée annoncée pour chaque traceur.</li>
		</ul>

		<h2>3.6 Vos droits et exercice</h2>
		<p>
			Conformément aux dispositions légales et réglementaires applicables, vous bénéficiez d'un
			droit d'accès, de rectification, de portabilité et d'effacement de ces données ou encore de
			limitation du traitement. Vous pouvez également, pour des motifs légitimes, vous opposer au
			traitement des données vous concernant. Vous pouvez, sous réserve de la production d'un
			justificatif d'identité valide, exercer vos droits en contactant le DPO de la FFACB, Madame
			Elodie Gicquel par courrier à FFACB, 3 bis avenue de Sainte Foy, 24500 Eymet ou par mail <a
				href="mailto:egicquel@ffacb.com">egicquel@ffacb.com</a
			>.<br />
			En cas de difficulté en lien avec la gestion de ses données personnelles, vous pouvez adresser
			une réclamation auprès du délégué à la protection des données personnelles de l'entreprise Madame
			Elodie GICQUEL, de la Commission Nationale de l'Informatique et des Libertés ou de toute autre
			autorité compétente.
		</p>
	</div>
</div>

<style lang="scss">
	.mentions {
		margin: 0 auto;
		padding: 150px 8rem;

		h1,
		h2,
		h3 {
			color: var(--dark-color-0d1c30);

			margin: 4rem;
			@media only screen and (max-width: 640px) {
				padding: 0;
				margin: 32px;
			}
		}

		h1 {
			font-size: 3rem;
		}

		h2 {
			font-size: 2rem;
		}
		h3 {
			font-size: 1.5rem;
		}
		a {
			color: var(--red-color-e65247);
			text-underline-offset: 5px;
		}
	}
</style>
