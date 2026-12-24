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
	<h2>What I do</h2>
	<p>I work at the intersection of leadership, design, and engineering.</p>
	<p>Today, my focus is on:</p>
	<ul>
		<li>Leading and growing cross-functional teams</li>
		<li>Owning and evolving design systems and platform UI</li>
		<li>Ensuring quality, accessibility, and scalability across products</li>
		<li>Translating strategy into clear roadmaps and shipped outcomes</li>
	</ul>
	<p>
		I still enjoy getting hands-on when it adds value, particularly around UX, front-end
		architecture, and system-level design decisions.
	</p>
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

	p + p {
		margin-block-end: 0;
	}

	ul {
		font-size: var(--font-size-medium);
		list-style: disc;
		padding-inline-start: calc(var(--inline-spacing) * 2);
		margin-block: var(--line-height);
		line-height: var(--line-height);

		li {
			text-wrap: pretty;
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
