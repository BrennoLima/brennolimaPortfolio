import { isSectionId } from '~/section-ids';
import { getSection } from '~/sections';
import { pageMeta } from '~/seo';
import type { Route } from './+types/section';

export function meta({ params }: Route.MetaArgs) {
	if (!isSectionId(params.section)) {
		return [{ title: 'Page not found · Brenno Lima' }, { name: 'robots', content: 'noindex' }];
	}
	const section = getSection(params.section);
	return pageMeta({
		title: `${section.title} · Brenno Lima`,
		description: section.description,
		path: `/${section.id}`,
	});
}

// The scene layout renders the section panel; this route only provides page metadata.
export default function SectionRoute() {
	return null;
}
