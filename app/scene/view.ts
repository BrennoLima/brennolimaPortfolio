import { isSectionId, type SectionId } from '~/section-ids';

/** What the scene is showing: the landing scene, one section, or a "not found" panel. */
export type View = SectionId | 'home' | 'missing';

export function viewFromPath(pathname: string): View {
	const slug = pathname.replace(/^\/+|\/+$/g, '');
	if (slug === '') return 'home';
	return isSectionId(slug) ? slug : 'missing';
}
