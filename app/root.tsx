import { useEffect, type ReactNode } from 'react';
import { isRouteErrorResponse, Link, Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router';
import type { Route } from './+types/root';
import '@fontsource/poppins/latin-400.css';
import '@fontsource/poppins/latin-600.css';
import '@fontsource/poppins/latin-700.css';
import './app.css';

export const links: Route.LinksFunction = () => [
	{ rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
	{ rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
	{ rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
	{ rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
	{ rel: 'manifest', href: '/site.webmanifest' },
];

export function Layout({ children }: { children: ReactNode }) {
	return (
		<html lang='en'>
			<head>
				<meta charSet='utf-8' />
				<meta name='viewport' content='width=device-width, initial-scale=1' />
				<meta name='theme-color' content='#413876' />
				<Meta />
				<Links />
			</head>
			<body>
				{children}
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function App() {
	useEffect(() => {
		// The 2020 site registered a caching service worker; make sure returning visitors drop it.
		navigator.serviceWorker
			?.getRegistrations()
			.then((registrations) => registrations.forEach((registration) => registration.unregister()))
			.catch(() => {});
	}, []);

	return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	let details = 'Something went wrong while loading this page.';
	let stack: string | undefined;

	if (isRouteErrorResponse(error)) {
		details = error.status === 404 ? 'That page could not be found.' : error.statusText || details;
	} else if (import.meta.env.DEV && error instanceof Error) {
		details = error.message;
		stack = error.stack;
	}

	return (
		<main className='mx-auto flex min-h-dvh max-w-xl flex-col items-start justify-center gap-4 p-6'>
			<h1 className='text-3xl font-bold text-white'>Oops.</h1>
			<p className='text-lilac'>{details}</p>
			<Link to='/' className='button-primary'>
				Back to the start
			</Link>
			{stack && <pre className='w-full overflow-x-auto text-xs text-lilac'>{stack}</pre>}
		</main>
	);
}
