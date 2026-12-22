import { type RouteConfig, index, layout, route } from '@react-router/dev/routes';

export default [
	layout('scene/Scene.tsx', [
		index('routes/home.tsx'),
		route(':section', 'routes/section.tsx'),
		route('*', 'routes/not-found.tsx'),
	]),
] satisfies RouteConfig;
