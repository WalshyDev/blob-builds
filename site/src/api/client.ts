import type { ApiResponse } from '~/api/api';

type Method = 'GET' | 'POST' | 'PATCH';

// Browser side API calls, authenticated by the session cookie
export async function apiRequest<T = unknown>(method: Method, path: string, body?: object): Promise<ApiResponse<T>> {
	try {
		const res = await fetch(`/api${path}`, {
			method,
			credentials: 'same-origin',
			headers: body !== undefined ? { 'Content-Type': 'application/json' } : {},
			body: body !== undefined ? JSON.stringify(body) : null,
		});

		return await res.json() as ApiResponse<T>;
	} catch (_) {
		return {
			success: false,
			code: -1,
			error: 'Could not reach Blob Builds. Check your connection and try again.',
		};
	}
}

export function projectPath(projectName: string, ...parts: string[]) {
	const encodedParts = [projectName, ...parts].map((part) => encodeURIComponent(part));
	return ['/projects', ...encodedParts].join('/');
}

// API validation errors start with the field name, e.g. "repoLink needs to be...", so swap it for the form label
const FIELD_LABELS: Record<string, string> = {
	name: 'Name',
	description: 'Description',
	repoLink: 'Source code link',
	wikiLink: 'Wiki link',
	supportedVersions: 'Supported versions',
	dependencies: 'Dependencies',
	dependency: 'Each dependency',
	fileNaming: 'Download file name',
	defaultReleaseChannel: 'Default release channel',
};

export function friendlyError(error: string) {
	const [firstWord, ...rest] = error.split(' ');
	const label = firstWord !== undefined ? FIELD_LABELS[firstWord] : undefined;

	if (label !== undefined) {
		return [label, ...rest].join(' ');
	}

	return error.charAt(0).toUpperCase() + error.slice(1);
}
