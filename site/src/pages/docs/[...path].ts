import type { APIContext } from 'astro';

// Docs are a separate static site, proxied so they are served under /docs
export async function GET({ request, locals }: APIContext) {
	const url = new URL(request.url);
	url.hostname = locals.runtime.env.DOCS_HOSTNAME;
	url.pathname = url.pathname.replace('/docs', '');

	return fetch(new Request(url, request));
}
