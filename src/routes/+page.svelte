<script>
	import OpenGraph from '#lib/OpenGraph.svelte';
	import TokenControls from '#lib/TokenControls.svelte';
	import Projects from '#lib/Projects.svelte';
	import Contact from '#lib/Contact.svelte';
	import links from '../data/contact-links.json';

	let { data } = $props();
	const projects = $derived(data.projects);

	const siteUrl = 'https://juanrios.me';

	let openGraphData = {
		title: 'Juan Rios – Design Systems & Platform UX',
		description:
			'Team Manager and UX Engineer working on design systems and platform UX, with a background in product design and front-end development.',
		url: siteUrl,
		ogImage: 'og-image.png',
		ogImageAlt: 'Juan Rios – Design Systems & Platform UX',
		twitterHandle: '@juanriosnl',
		structuredData: {
			'@context': 'https://schema.org',
			'@type': 'Person',
			name: 'Juan Rios',
			url: siteUrl,
			jobTitle: 'Team Manager and UX Engineer',
			worksFor: { '@type': 'Organization', name: 'Mendix', url: 'https://www.mendix.com' },
			sameAs: [links.x, links.github, links.linkedin]
		}
	};
</script>

<OpenGraph {...openGraphData} />

<div class="hero">
	<div>
		<h1>I build the systems other teams build with.</h1>
		<p>
			Currently, I’m a Team Manager and UX Engineer at <a href="https://www.mendix.com">Mendix</a>,
			working on design systems and platform UI across the developer portal. With a background in
			product design and front-end development, I combine strategic leadership with hands-on
			experience.
		</p>
	</div>
	<TokenControls />
</div>
<section>
	<h2>How I work</h2>
	<div class="principles">
		<div>
			<h3>One-offs stay out of the system.</h3>
			<p>
				If only one team needs it, that team should build it and own it. It joins the design system
				when others need it too.
			</p>
		</div>
		<div>
			<h3>There’s more than one way to grow.</h3>
			<p>
				I’ve worked as a designer, a developer and a manager, so I know a career doesn’t have to
				follow one path. I help people find theirs, whether that’s going deeper, switching craft or
				leading.
			</p>
		</div>
		<div>
			<h3>Design systems don’t limit creativity.</h3>
			<p>
				Creativity is in how you solve the problem, not in redrawing the button. A good system
				settles the small decisions so designers can spend their time on the hard ones.
			</p>
		</div>
	</div>
</section>
<section id="work">
	<h2>Selected Work</h2>
	<p>
		These projects reflect my background as a designer, developer, and maker. This hands-on
		experience helps how I lead teams and make product decisions today.
	</p>
	<Projects {projects} />
</section>

<section id="contact">
	<h2>Get in touch</h2>
	<Contact />
</section>

<style>
	.hero {
		align-items: start;
		display: grid;
		gap: 2.5rem 3rem;
		margin-block-start: calc(var(--line-height) * 5);

		@media (width >= 50rem) {
			grid-template-columns: minmax(0, 1fr) 18rem;
		}
	}

	h1 {
		font-size: var(--font-size-x-large);
		font-weight: var(--font-weight-bold);
		margin-block: 0 calc(var(--line-height) / 2);
		line-height: calc(var(--line-height) / 1.3);
	}

	p {
		margin-block: 0 var(--line-height);
	}

	.principles {
		display: grid;
		row-gap: calc(var(--line-height) * var(--density));

		h3 {
			color: var(--text-strong);
			font-size: calc(var(--font-size-medium) * var(--type-scale));
			margin-block-end: 0.25rem;
		}

		p {
			margin-block-end: 0;
		}
	}

	section {
		scroll-margin-top: calc(var(--line-height) * 3);

		> h2 {
			color: var(--text-secondary);
			font-size: var(--font-size-small);
			font-style: normal;
			font-weight: var(--font-weight);
			letter-spacing: normal;
			line-height: 1;
			margin-block-end: var(--line-height);
			margin-block-start: 0;
			text-transform: uppercase;
		}
	}
</style>
