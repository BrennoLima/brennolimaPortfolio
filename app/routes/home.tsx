import { profile } from '~/content';
import { pageMeta } from '~/seo';

export function meta() {
	return [
		...pageMeta({
			title: `Brenno Lima · ${profile.role}`,
			description: profile.summary,
			path: '/',
		}),
		{
			'script:ld+json': {
				'@context': 'https://schema.org',
				'@type': 'Person',
				name: profile.fullName,
				jobTitle: profile.role,
				url: 'https://brennolima.com',
				sameAs: [profile.linkedin, profile.github],
			},
		},
	];
}

// The scene layout renders everything; this route only provides page metadata.
export default function Home() {
	return null;
}
