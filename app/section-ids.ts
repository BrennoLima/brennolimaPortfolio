// Kept free of imports so react-router.config.ts can read it at build time.
export const sectionIds = [
	'about',
	'education',
	'skills',
	'work',
	'projects',
	'contact',
] as const;

export type SectionId = (typeof sectionIds)[number];

export function isSectionId(value: string | undefined): value is SectionId {
	return sectionIds.includes(value as SectionId);
}
