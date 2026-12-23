import { siteUrl } from '~/content';

export function loader() {
	const text = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
	return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
