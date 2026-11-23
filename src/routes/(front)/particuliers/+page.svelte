<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import SimpleButton from '$lib/components/SimpleButton.svelte';

	let isAssurancesEnabled = true;
</script>

<Seo
	title="Faire construire sa maison avec des artisans coopérateurs | FFACB"
	description="Construction, rénovation ou agrandissement : confiez votre projet à des artisans coopérateurs de proximité, avec les garanties du contrat CCMI."
/>

<div
	class="w-full h-[calc(100vh-112px)] flex flex-col justify-end items-start relative shadow-inner"
>
	<img width="1620" height="1080"
		class="w-full h-full object-cover bg-cover absolute"
		src="/images/DSC03-6-scaled.jpg?width=1920&height=1080"
		alt="federation"
	/>
	<div
		class="relative sm:ml-32 ml-0 flex h-[95%] sm:w-2/5 w-full flex-col justify-end items-center overflow-hidden"
	>
		<img width="240" height="543"
			class="absolute w-full top-0 sm:block hidden"
			alt="background"
			src="/images/pictos/FFACB_formebleu.svg"
		/>
		<div class="z-10 p-16 flex flex-col justify-center">
			<h1 class="w-full h1-white font-extrabold mb-8">
				La Fédération Française des Artisans Coopérateurs du Bâtiment (FFACB)
			</h1>
		</div>
	</div>
</div>
<div class="flex flex-row bg-white">
	<div class="basis-full md:basis-1/2 p-16 sm:pl-48">
		<h2 class="h2-blue font-bold">
			Des travaux de qualité, responsables et de proximité avec nos coopératives membres !
		</h2>
		<p>
			Savoir s'entourer de professionnels compétents, fiables et à l'écoute est essentiel lorsqu'on
			entreprend un projet de construction, des travaux de rénovation ou d'aménagement. Découvrez
			pourquoi choisir une coopérative membre de la FFACB est un gage de qualité, de sérénité et de
			confiance.
		</p>
		<br />
		<h3 class="h2-blue font-bold text-base">QU'EST-CE QU'UNE COOPÉRATIVE ARTISANALE ?</h3>
		<p>
			C'est une structure qui rassemble des artisans partageant des valeurs fortes et un
			savoir-faire reconnu. Différents corps de métier vont constituer la coopérative (maçonnerie,
			charpente, plomberie, électricité, couverture, peinture, menuiserie, et bien d'autres encore)
			afin de mutualiser leurs compétences, moyens et ressources, dans le but de proposer une offre
			de travaux complète, cohérente et bien coordonnée. C'est l'esprit collectif au service de
			votre projet.
		</p>
		<br />
		<h3 class="h2-blue font-bold text-base">QUI EST LA FFACB ?</h3>
		<p>
			La Fédération Française des Artisans Coopérateurs du Bâtiment (FFACB) est une Organisation
			Professionnelle Nationale créée en 1988 qui rassemble les coopératives d'artisans de
			productions et de services du bâtiment.
			<br />
			La FFACB agit comme un réseau fédérateur, apportant soutien, formation et accompagnement aux coopératives
			adhérentes.
		</p>
		<div class="mt-4 flex">
			<SimpleButton
				backgroundColor="bg-blue"
				borderColor="border-blue"
				title="Decouvrir la FFACB"
				link="/federation"
			></SimpleButton>
		</div>
	</div>
	<div class="basis-1/2 flex-col hidden md:flex">
		<div class="h-full w-full relative overflow-hidden">
			<img width="282" height="600"
				class="absolute top-1/2 -translate-y-1/2 right-0 scale-150"
				src="/images/profesionnel-droit.png"
				alt="travaux"
			/>
		</div>
	</div>
</div>

<div class="flex flex-row bg-dark overflow-hidden">
	<div class="basis-1/2 flex-col hidden md:flex">
		<div class="h-full w-full relative">
			<img width="282" height="600"
				class="absolute -scale-x-150 top-1/2 -translate-y-1/2 left- scale-150"
				src="/images/profesionnel-droit.png"
				alt="travaux"
			/>
		</div>
	</div>

	<div class="basis-full md:basis-1/2 p-16 sm:pr-48 pr-16 md:pl-0 sm:pl-48 sm:w-auto w-full">
		<h2 class="h2-blue font-bold">Pourquoi faire appel à une coopérative membre de la FFACB ?</h2>
		<br />
		<!-- <img width="512" height="512" src="/images/pictos/picto-certif.svg" class="w-20" alt="picto certif" />
		<br />
		<h3 class="h2-blue font-bold text-base">UN GAGE DE QUALITÉ ET DE SAVOIR-FAIRE</h3>
		<p class="text-white">
			Les coopératives regroupent des artisans qualifiés, et expérimentés. Ces professionnels
			maîtrisent parfaitement les techniques traditionnelles et modernes du bâtiment, disposent de
			compétences avérées et s'adaptent aux exigences spécifiques de chaque projet
		</p> -->
		<br />
		<img width="512" height="512" src="/images/pictos/picto-certif.svg" class="w-20" alt="picto certif" />
		<br />
		<h3 class="h2-blue font-bold text-base">
			UNE COORDINATION FACILITÉE ET DES INTERMÉDIAIRES LIMITÉS
		</h3>
		<p class="text-white">
			Les artisans se connaissent et ont l'habitude de travailler ensemble ce qui favorise la
			synergie, la fluidité du chantier mais surtout une bonne communication entre les intervenants.
			Le mouvement coopératif permet des intervenants majoritairement, voire exclusivement, associés
			de la coopérative. Les coopératives étant, en effet, légalement limitées dans l'intervention
			de sous-traitants afin de favoriser l'activité de ses membres.
		</p>

		<div class="sm:w-max w-full mt-8 p-4 pt-2 pb-2 font-bold text-white bg-red rounded-3xl">
			<strong>Résultats :</strong> moins d'intermédiaires, un meilleur suivi,<br /> une communication
			fluide et des chantiers plus sereins.
		</div>
		<br />
		<p class="text-white">
			Une coopérative repose sur un collectif d'artisans solidaires, ce qui limite les risques
			d'abandon de chantier liés à un acteur isolé. En cas de difficulté d'un membre, les autres
			prennent le relais. Le fonctionnement mutualisé protège votre projet.
		</p>
	</div>
</div>

<div class="flex w-full sm:flex-row flex-col">
	<div class="text-white sm:w-1/2 w-full p-16 sm:pl-48 bg-lightgrey flex flex-col">
		<img width="512" height="512" src="/images/pictos/picto-interlocuteur.svg" class="w-20" alt="picto justice" />
		<br />
		<h3 class="h2-blue font-bold text-base">UN INTERLOCUTEUR UNIQUE</h3>
		<p class="text-dark">
			Malgré la pluralité d'associés, tout est centralisé au sein de la coopérative afin d'offrir
			aux clients un interlocuteur unique. Vous ne signez de contrat qu'avec la coopérative et non
			avec les membres. De la même façon, en cas de sinistres, vous n'aurez que l'assureur de la
			coopérative à solliciter, ce dernier se chargera, le cas échéant, des recours auprès des
			entreprises.
			<br /><br />
			Dans une coopérative, les artisans ne sont pas des exécutants invisibles : ce sont vos interlocuteurs
			directs. Vous échangez avec celles et ceux qui vont vraiment réaliser vos travaux. Cette relation
			de proximité renforce la transparence, la réactivité et le climat de confiance.
		</p>
	</div>

	<div class="text-white sm:w-1/2 w-full p-16 sm:pr-48 bg-white flex flex-col">
		<img width="480" height="480" src="/images/pictos/picto-justice.svg" class="w-20" alt="picto justice" />
		<br />
		<h3 class="h2-blue font-bold text-base">UNE CONFORMITÉ À LA RÈGLEMENTATION</h3>
		<p class="text-dark">
			La FFACB veille à ce que ses membres respectent et appliquent la règlementation. Elle dispose
			de juristes et travaille avec des avocats et experts spécialisés pour s'en assurer. Une
			révision quinquennale est par ailleurs réalisée afin d'évaluer le fonctionnement de la
			coopérative et lui indiquer les éventuelles corrections à effectuer.
			<br /><br />
			La FFACB met à disposition de ses membres divers supports et documents contractuels (contrats, avenants,
			protocoles etc.) conformes à la règlementation leur permettant d'exercer leur activité, notamment
			:
		</p>
		<br />
		<ul class="">
			<li class="text-blue mb-2">
				<span class="w-2 h-2 inline-block bg-blue rounded-full mr-2"></span>Le CCMI - Contrat de
				construction de maison individuelle
			</li>
			<li class="text-blue mb-2">
				<span class="w-2 h-2 inline-block bg-blue rounded-full mr-2"></span>Le Marché de Travaux
			</li>
			<li class="text-blue mb-2">
				<span class="w-2 h-2 inline-block bg-blue rounded-full mr-2"></span>Le Contrat de
				Sous-Traitance etc.
			</li>
		</ul>
		<p class="text-dark">
			Les coopératives en début d'activité ont, par ailleurs, l'obligation de soumettre leurs
			premiers contrats à la FFACB afin que cette dernière s'assure de leur conformité.
		</p>
	</div>
</div>
<div class="bg-dark flex sm:flex-row flex-col justify-center items-center pt-9 pb-9">
	<div class="text-white sm:w-1/2 w-full p-16 sm:pl-48 flex flex-col">
		<img width="512" height="512" src="/images/pictos/picto-assur.svg" class="w-20" alt="picto assur" />
		<br />
		<h3 class="h2-blue font-bold text-base">UN GAGE DE QUALITÉ ET DE SAVOIR-FAIRE</h3>
		<p class="text-white">
			Les coopératives regroupent des artisans qualifiés, et expérimentés. Ces professionnels
			maîtrisent parfaitement les techniques traditionnelles et modernes du bâtiment, disposent de
			compétences avérées et s'adaptent aux exigences spécifiques de chaque projet.
		</p>
	</div>

	<div class="text-white sm:w-1/2 w-full p-16 sm:pr-48 flex flex-col sm:pb-0 pb-48">
		<div class="relative">
			<div class="absolute bottom-full w-full flex">
				<input
					type="button"
					on:click={() => (isAssurancesEnabled = true)}
					class="uppercase absolute bottom-0 left-6 w-1/2 z-10 bg-white text-dark text-center rounded-tl-3xl rounded-tr-3xl cursor-pointer"
					value="Assurances obligatoires"
				/>

				<input
					type="button"
					on:click={() => (isAssurancesEnabled = false)}
					class="uppercase absolute bottom-0 right-6 w-1/2 bg-lightgrey {isAssurancesEnabled
						? ''
						: 'z-20'} text-dark text-center rounded-tl-3xl rounded-tr-3xl cursor-pointer"
					value="Garanties"
				/>
			</div>

			<div class="flex flex-col rounded-3xl p-8 bg-white relative">
				<div>
					<p class="text-dark pl-4 text-lg font-bold">De la coopérative :</p>
					<ul class="">
						<li class="text-dark mb-2">
							<span class="w-2 h-2 inline-block bg-blue rounded-full mr-2"></span>Responsabilité
							Civile Professionnelle.
						</li>
						<li class="text-dark mb-2">
							<span class="w-2 h-2 inline-block bg-blue rounded-full mr-2"></span>Assurance
							décennale.
						</li>
						<li class="text-dark mb-2">
							<span class="w-2 h-2 inline-block bg-blue rounded-full mr-2"></span>TRC, Tous Risques
							Chantier.
						</li>
					</ul>

					<p class="text-dark pl-4 text-lg mt-2 font-bold">Du Maître de l'Ouvrage :</p>
					<ul class="">
						<li class="text-dark mb-2">
							<span class="w-2 h-2 inline-block bg-blue rounded-full mr-2"></span>Assurance
							Dommages-Ouvrage.
						</li>
					</ul>
				</div>
			</div>

			<div
				class="flex flex-col rounded-3xl p-8 bg-lightgrey top-0 w-full absolute {isAssurancesEnabled
					? 'hidden'
					: ''}"
			>
				<div>
					<ul class="">
						<li class="text-dark mb-2">
							<span class="w-2 h-2 inline-block bg-blue rounded-full mr-2"></span>La Garantie de
							Remboursement des Acomptes (garantie facultative dans le cadre du Contrat de
							Construction de Maison Individuelle - CCMI).
						</li>
						<li class="text-dark mb-2">
							<span class="w-2 h-2 inline-block bg-blue rounded-full mr-2"></span>La Garantie de
							Livraison à prix et délai convenus (garantie obligatoire dans le cadre du Contrat de
							Construction de Maison Individuelle - CCMI).
						</li>
						<li class="text-dark mb-2">
							<span class="w-2 h-2 inline-block bg-blue rounded-full mr-2"></span>La Garantie de
							Paiement des sous-traitants.
						</li>
						<li class="text-dark mb-2">
							<span class="w-2 h-2 inline-block bg-blue rounded-full mr-2"></span>La Garantie
							Financière d’Achèvement (garantie obligatoire dans le cadre d’une Vente en l’État de
							Futur Achèvement - VEFA).
						</li>
					</ul>
				</div>
			</div>
		</div>
	</div>
</div>
<div class="bg-white pb-4">
	<div class="flex flex-col justify-center items-center p-16 sm:pr-48 sm:pl-48">
		<img width="512" height="512" src="/images/pictos/picto-conformite.svg" class="w-20" alt="picto justice" />
		<br />
		<h3 class="h2-blue font-bold text-base">UNE GARANTIE DE CONFORMITÉ DES TRAVAUX RÉALISÉS :</h3>
		<p class="text-dark">
			La réalisation de travaux conformes est assurée au travers de 3 Garanties relevant de
			l'Assurance décennale des Coopératives :
		</p>
	</div>

	<div class="flex flex-row flex-wrap justify-center items-center w-full sm:pr-32 sm:pl-32">
		<div class="sm:basis-1/3 basis-full sm:p-2 p-8" style="height: -webkit-fill-available;">
			<div class="bg-lightgrey rounded-3xl flex flex-col justify-center items-center p-8 h-full">
				<div class="text-center">
					<p class="text-lg font-bold">LA GARANTIE DE PARFAIT ACHÈVEMENT (1 AN)</p>
					<p>
						La coopérative doit réparer tous les désordres signalés par le Maître de l'Ouvrage
						pendant l'année qui suit la réception des travaux (sauf usure normale ou mauvais usage).
					</p>
				</div>
			</div>
		</div>
		<div class="sm:basis-1/3 basis-full sm:p-2 p-8" style="height: -webkit-fill-available;">
			<div class="bg-lightgrey rounded-3xl flex flex-col justify-center items-center p-8 h-full">
				<div class="text-center">
					<p class="text-lg font-bold">
						LA GARANTIE DE BON FONCTIONNEMENT OU GARANTIE BIENNALE (2 ANS)
					</p>
					<p>
						Cette garantie couvre, pendant 2 ans à compter de la réception des travaux, les éléments
						d'équipements dissociables du bâti (exemples : portes, volets, robinetterie etc.). Elle
						oblige, durant cette période, la coopérative à réparer ou remplacer les équipements
						défectueux.
					</p>
				</div>
			</div>
		</div>
		<div class="sm:basis-1/3 basis-full sm:p-2 p-8" style="height: -webkit-fill-available;">
			<div class="bg-lightgrey rounded-3xl flex flex-col justify-center items-center p-8 h-full">
				<div class="text-center">
					<p class="text-lg font-bold">LA GARANTIE DÉCENNALE (10 ANS)</p>
					<p>
						Cette garantie couvre, pendant 10 ans à compter de la réception des travaux, les
						dommages qui compromettent la solidité de l'ouvrage ou le rendent impropre à sa
						destination et toute malfaçon d'un élément d'équipement lié au gros œuvre.
					</p>
				</div>
			</div>
		</div>
	</div>
</div>

<div class="bg-dark flex sm:flex-row flex-col justify-center items-start pt-9 pb-9">
	<div class="text-white sm:w-1/2 w-full p-16 sm:pl-48 flex flex-col">
		<img width="512" height="512" src="/images/pictos/picto-shake.svg" class="w-20" alt="picto shake" />
		<br />
		<h3 class="h2-blue font-bold text-base">UN SUIVI ET UN ACCOMPAGNEMENT PERSONNALISÉS</h3>
		<p class="text-white">
			La coopérative vous accompagne de la conception à la réalisation des travaux ainsi qu'à leurs
			entretiens. Votre projet étant unique, la coopérative vous dispensera des conseils
			personnalisés adaptés à votre situation et vos éventuelles contraintes (choix techniques,
			matériaux, normes en vigueur, aides financières etc.).
			<br /><br />
			Les conseils sont donnés dans votre seul intérêt, avec une vraie écoute et une recherche de solutions
			techniques adaptées à votre projet, à votre budget et à vos valeurs (matériaux durables, performance
			énergétique, etc.).
			<br /><br />
			Ce suivi personnalisé vous permet de prendre des décisions éclairées et d'optimiser votre budget.
		</p>
	</div>

	<div class="text-white sm:w-1/2 w-full p-16 sm:pr-48 flex flex-col">
		<img width="512" height="512" src="/images/pictos/picto-quali.svg" class="w-20" alt="picto quali" />
		<br />
		<h3 class="h2-blue font-bold text-base">UNE DÉMARCHE QUALITÉ</h3>
		<p class="text-white">
			Les coopératives membres de la FFACB ont mis en application la démarche qualité développée par
			la Fédération et soutenue par la DECAS (Direction des Entreprises Commerciales, Artisanales et
			de Services), afin de mettre en place un processus incitateur de reconnaissance des « bons »
			constructeurs notamment dans le secteur de la maison individuelle.
		</p>
	</div>
</div>

<div class="bg-white pb-4">
	<div class="flex flex-col justify-center items-center p-16 sm:pr-48 sm:pl-48 sm:pb-48 pb-32">
		<img width="512" height="512" src="/images/pictos/picto-conformite.svg" class="w-20" alt="picto justice" />
		<br />
		<h3 class="h2-blue font-bold text-base">
			UN IMPACT LOCAL ET UN SOUTIEN À L'ÉCONOMIE SOLIDAIRE :
		</h3>
		<p class="text-dark">
			Faire appel à une coopérative artisanale favorise l'activité d'artisans locaux et permet le
			soutien à un modèle économique coopératif et solidaire, loin du modèle purement lucratif.
		</p>
	</div>

	<div class="flex flex-row flex-wrap justify-center items-center w-full sm:pr-32 sm:pl-32">
		<div class="sm:basis-1/2 basis-full sm:p-2 p-8" style="height: -webkit-fill-available;">
			<div
				class="bg-lightgrey rounded-3xl flex flex-col justify-center items-center p-8 h-full relative"
			>
				<div
					class="absolute top-0 -translate-y-1/2 border bg-white border-black rounded-full w-32 p-4"
				>
					<img width="600" height="589"
						src="/images/pictos/picto-femme.svg"
						class="fill-blue p-2 text-blue"
						alt="picto quali"
					/>
				</div>

				<div class="text-center mt-16">
					<p class="font-Funnel-Sans-Italic">
						« Nous avons avant toute chose adhéré aux principes du travail artisanal et aux valeurs
						d'entreprises locales qui transmettent leur savoir-faire. Au-delà de ça, nous avons
						particulièrement apprécié qu'une vraie relation humaine se soit installée avec les
						artisans. Ils travaillent dans la solidarité et l'écoute les uns des autres et sont
						attentifs aux demandes du client. Les échanges ont été exceptionnels et en plus de la
						réussite de notre projet, nous avons passé de vrais bons moments avec toute l'équipe
						dédiée à notre maison »
					</p>
					<br />
					<p class="text-blue font-semibold">
						Veronica Emery, propriétaire d'une maison bois à Thoiry réalisée par une coopérative
						membre de la FFACB dans le Pays de Gex.
					</p>
				</div>
			</div>
		</div>
		<div class="sm:basis-1/2 basis-full sm:p-2 p-8" style="height: -webkit-fill-available;">
			<div
				class="bg-lightgrey rounded-3xl flex flex-col justify-center items-center p-8 h-full relative"
			>
				<div
					class="absolute top-0 -translate-y-1/2 border bg-white border-black rounded-full w-32 p-4"
				>
					<img width="512" height="512"
						src="/images/pictos/picto-interlocuteur.svg"
						class="fill-blue p-4 text-blue"
						alt="picto quali"
					/>
				</div>
				<div class="text-center mt-16">
					<p class="font-Funnel-Sans-Italic">
						« J'ai réalisé mon 2d projet de construction de maison avec l'entreprise Myotte-Duquet
						dont la coopérative est affiliée à la FFACB. Ayant moi-même une appétence pour le
						secteur de la construction dans lequel je travaille à présent, j'ai souhaité gérer
						certains lots et faire appel à des artisans que je connaissais sur mon secteur. Grâce au
						système de la coopérative, j'ai pu avoir accès à un fonctionnement à tiroirs. Pouvoir
						s'adapter à différents besoins et clients est une force. La souplesse de cette mise en
						œuvre a vraiment été une plus-value pour moi qui souhaitait garder la main sur certaines
						choses »
					</p>
					<br />

					<p class="text-blue font-semibold">
						Explique Sylvain Martin, propriétaire dans le Pays de Gex.
					</p>
				</div>
			</div>
		</div>
	</div>
</div>

<div class="bg-red text-center p-16 flex flex-col justify-center items-center">
	<div class="sm:pr-48 sm:pl-48 flex flex-col justify-center items-center">
		<h3 class="h2-blue text-white font-bold">Comment trouver une coopérative avec la FFACB ?</h3>

		<p class="font-semibold text-lg text-white mt-4 mb-6">
			La FFACB dispose d'un réseau national de coopératives réparties sur tout le territoire. Pour
			trouver les coopératives proches de chez vous, il suffit de consulter la carte ci-dessous ou
			de contacter directement la Fédération.
		</p>
		<SimpleButton
			backgroundColor="bg-dark"
			title="Nos coopératives"
			link="/cooperatives"
			borderColor="border-dark"
		></SimpleButton>

		<p class="font-light text-lg text-white mt-4 mb-6">
			Vous pourrez ainsi obtenir une mise en relation avec des professionnels qualifiés et reconnus.
		</p>
		<p class="font-light text-lg text-white mt-4 mb-6">
			Quel que soit votre projet, les coopératives membres de la FFACB ont la capacité de tout
			mettre en œuvre pour s'adapter à vos demandes particulières.
		</p>
	</div>
</div>

<div class="bg-white flex justify-center items-center pt-12 pb-12">
	<div class="h-auto sm:block hidden">
		<div class=" border bg-dark border-black rounded-full p-8 w-32">
			<img width="600" height="589" src="/images/pictos/picto-femme.svg" class="" alt="picto quali" />
		</div>
	</div>
	<div class="sm:w-3/5 w-full sm:p-0 p-16 sm:ml-7">
		<div class="font-Funnel-Sans-Italic text-lg text-dark">
			« À travers notre modèle d'économie sociale et solidaire, nous incitons les clients à être
			consomm'acteurs. De notre côté, en adhérant à la FFACB, nous leur offrons un cadre juridique
			et réglementaire sécurisant. Les professionnels de la FFACB sont de vrais experts en matière
			de CCMI, ils sont très pointilleux et nous obligent à être exemplaires dans notre gestion des
			contrats. En cas de doute, de litige ou de problématique, ils répondent de manière très
			réactive à nos questions. C'est protecteur pour tout le monde, les artisans et les clients »
		</div>
		<br />
		<div class="text-blue text-sm">
			Témoigne Anne Lang, gérante d'Avenir et Bois et membre de la coopérative ARTCOPA en Alsace.
		</div>
	</div>
</div>
