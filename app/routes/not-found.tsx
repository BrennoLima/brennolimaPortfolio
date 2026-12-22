export function meta() {
	return [{ title: 'Page not found · Brenno Lima' }, { name: 'robots', content: 'noindex' }];
}

// The scene layout renders the "not found" panel; this route only provides page metadata.
export default function NotFoundRoute() {
	return null;
}
