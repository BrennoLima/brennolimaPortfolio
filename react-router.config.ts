import type { Config } from '@react-router/dev/config';
import { sectionIds } from './app/section-ids';

export default {
	ssr: false,
	prerender: ['/', ...sectionIds.map((id) => `/${id}`), '/sitemap.xml', '/robots.txt'],
} satisfies Config;
