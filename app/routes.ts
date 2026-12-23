import { type RouteConfig, index, layout, route } from '@react-router/dev/routes';

export default [
	route('sitemap.xml', 'routes/sitemap.ts'),
	route('robots.txt', 'routes/robots.ts'),
	layout('scene/Scene.tsx', [
		index('routes/home.tsx'),
		route(':section', 'routes/section.tsx'),
		route('*', 'routes/not-found.tsx'),
	]),
] satisfies RouteConfig;
