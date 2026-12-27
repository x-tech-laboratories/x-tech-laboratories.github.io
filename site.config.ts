// The site's settings for the X-App site framework: its title, sidebar, look and the badge files it adds.
import { readFileSync } from 'node:fs';
import { define_site, type ExtraFile } from '@x-tech-laboratories/x-app/site/model';

const COLOURS = ['red', 'orange', 'yellow', 'green', 'brightgreen'];

// A shields.io endpoint badge for every scored repository, at /badges/<owner>/<repo>.json.
function readiness_badges(): ExtraFile[] {
	const readiness = JSON.parse(readFileSync(new URL('./src/data/readiness.json', import.meta.url), 'utf8')) as Record<
		string,
		{ repo: string; score: number; total: number }
	>;
	return Object.values(readiness).map((r) => ({
		path: `badges/${r.repo}.json`,
		content: JSON.stringify({
			schemaVersion: 1,
			label: 'AI readiness',
			message: `${r.score}/${r.total}`,
			color: COLOURS[Math.round((r.score / r.total) * (COLOURS.length - 1))],
		}),
	}));
}

export default define_site({
	title: 'X-Tech Laboratories',
	description: 'An experimental, AI-first platform and a set of free, self-hosted apps built on it, sharing one framework and one design.',
	site: 'https://x-tech-laboratories.github.io',
	content: 'src/content/docs',
	logo: './org/branding/logo/x-tech-laboratories.svg',
	logo_replaces_title: true,
	favicon: '/favicon.svg',
	social: [
		{ icon: 'github', label: 'GitHub', href: 'https://github.com/x-tech-laboratories' },
		{ icon: 'matrix', label: 'Matrix', href: 'https://matrix.to/#/#x-tech-laboratories:matrix.org' },
	],
	edit_link: 'https://github.com/x-tech-laboratories/x-tech-laboratories.github.io/edit/main/',
	last_updated: true,
	redirects: {
		'/guidelines/readiness/': '/standards/readiness/',
		'/awesome/': '/',
	},
	css: [
		'@x-tech-laboratories/halon/halon-tokens.css',
		'@x-tech-laboratories/halon/halon.css',
		'@x-tech-laboratories/halon/site.css',
		'@fontsource/noto-sans/400.css',
		'@fontsource/noto-sans/500.css',
		'@fontsource/noto-sans/600.css',
		'@fontsource/noto-sans/700.css',
		'./src/components/rule.css',
	],
	sidebar: [
		{ slug: '', label: 'Home' },
		{ slug: 'founder' },
		{ label: 'Guidelines', autogenerate: { directory: 'guidelines' } },
		{ label: 'Standards', autogenerate: { directory: 'standards' } },
		{
			label: 'Projects',
			slug: 'projects',
			items: [
				{ mount: 'projects/x-app' },
				{ mount: 'projects/x-backups' },
				{ mount: 'projects/x-fitness' },
				{ mount: 'projects/x-nix' },
				{ mount: 'projects/x-pad' },
				{ mount: 'projects/x-tasks' },
			],
		},
		{ slug: 'join' },
	],
	// Each app's docs stay in its own repository and are fetched from there when this site is built. Pages a mount's
	// sidebar does not list, such as plans and roadmaps, are still built but are not in the sidebar.
	mounts: [
		{
			at: 'projects/x-app',
			label: 'X-App',
			source: { repo: 'x-tech-laboratories/X-App', path: 'docs', ref: 'main' },
			edit_link: 'https://github.com/x-tech-laboratories/X-App/edit/main/docs/',
			collapsed: true,
			// The API reference, made from X-App's source when this site is built.
			reference: { source: 'src', package: '@x-tech-laboratories/x-app' },
			sidebar: [
				{ label: 'Guides', autogenerate: { directory: 'guides' } },
				{ slug: 'connecting' },
				{ slug: 'ui-design' },
				{ slug: 'decisions' },
			],
		},
		{
			at: 'projects/x-backups',
			label: 'X-Backups',
			source: { repo: 'x-tech-laboratories/X-Backups', path: 'docs', ref: 'main' },
			edit_link: 'https://github.com/x-tech-laboratories/X-Backups/edit/main/docs/',
			collapsed: true,
			sidebar: [
				{ label: 'User guide', autogenerate: { directory: 'user' } },
				{ slug: 'architecture' },
				{ label: 'App reviews', autogenerate: { directory: 'app-reviews' }, collapsed: true },
			],
		},
		{
			at: 'projects/x-fitness',
			label: 'X-Fitness',
			source: { repo: 'x-tech-laboratories/X-Fitness', path: 'docs', ref: 'main' },
			edit_link: 'https://github.com/x-tech-laboratories/X-Fitness/edit/main/docs/',
			collapsed: true,
			sidebar: [
				{ label: 'User guide', autogenerate: { directory: 'user' } },
				{ label: 'Developer guide', autogenerate: { directory: 'developer' } },
			],
		},
		{
			at: 'projects/x-nix',
			label: 'X-Nix',
			source: { repo: 'x-tech-laboratories/X-Nix', path: 'docs', ref: 'main' },
			edit_link: 'https://github.com/x-tech-laboratories/X-Nix/edit/main/docs/',
			collapsed: true,
			sidebar: [
				{ label: 'User guide', autogenerate: { directory: 'user' } },
				{ label: 'Developer guide', autogenerate: { directory: 'developer' } },
				{ slug: 'decisions' },
			],
		},
		{
			at: 'projects/x-pad',
			label: 'X-Pad',
			source: { repo: 'x-tech-laboratories/X-Pad', path: 'docs', ref: 'main' },
			edit_link: 'https://github.com/x-tech-laboratories/X-Pad/edit/main/docs/',
			collapsed: true,
			sidebar: [
				{ slug: 'user' },
				{ slug: 'developer' },
			],
		},
		{
			at: 'projects/x-tasks',
			label: 'X-Tasks',
			source: { repo: 'x-tech-laboratories/X-Tasks', path: 'docs', ref: 'main' },
			edit_link: 'https://github.com/x-tech-laboratories/X-Tasks/edit/main/docs/',
			collapsed: true,
			sidebar: [
				{ label: 'User guide', autogenerate: { directory: 'user' } },
				{ label: 'Developer guide', autogenerate: { directory: 'developer' } },
				{ slug: 'standard' },
			],
		},
	],
	files: readiness_badges,
});
