import type { UserResponse } from '@/types/api/user';
import type { APIContext, AstroGlobal } from 'astro';

type AstroCtx = AstroGlobal | APIContext;

export function getProjects(ctx: AstroCtx) {
	return _fetch<ProjectResponse[]>(ctx, '/projects');
}

export function getProject(ctx: AstroCtx, projectName: string) {
	return _fetch<ProjectResponse>(ctx, `/projects/${encodeURIComponent(projectName)}`);
}

export interface ProjectBuilds {
	[releaseChannel: string]: BuildResponse[];
}

export function getAllProjectBuilds(
	ctx: AstroCtx,
	projectName: string,
	page = 1,
	perPage = 100,
) {
	return _fetch<ProjectBuilds>(ctx, `/builds/${projectName}?page=${page}&per_page=${perPage}`);
}

export function getProjectBuilds(
	ctx: AstroCtx,
	projectName: string,
	releaseChannel: string,
	page = 1,
	perPage = 100,
) {
	return _fetch<ProjectBuilds>(ctx, `/builds/${projectName}/${releaseChannel}?page=${page}&per_page=${perPage}`);
}

export function getLatestBuild(ctx: AstroCtx, projectName: string, releaseChannel: string) {
	return _fetch<BuildResponse>(
		ctx,
		`/builds/${encodeURIComponent(projectName)}/${encodeURIComponent(releaseChannel)}/latest`,
	);
}

export function getUser(ctx: AstroCtx) {
	return _fetch<UserResponse>(ctx, '/users/@me', ctx.request);
}

export function getUserProjects(ctx: AstroCtx) {
	return _fetch<ProjectResponse[]>(ctx, '/users/@me/projects', ctx.request);
}

export function getProjectReleaseChannels(ctx: AstroCtx, projectName: string) {
	return _fetch<ReleaseChannelDetails[]>(ctx, `/projects/${encodeURIComponent(projectName)}/release-channels`);
}

export function getProjectSettings(ctx: AstroCtx, projectName: string) {
	return _fetch<ProjectSettings>(ctx, `/projects/${encodeURIComponent(projectName)}/settings`, ctx.request);
}

export interface DownloadAnalyticsDataPoint {
	ts: number;
	downloads: number;
}

export interface ProjectAnalyticsResponse {
	data: DownloadAnalyticsDataPoint[];
	rows: number;
}

export function _fetch<T = unknown>(
	ctx: AstroCtx,
	path: string,
	requestInit?: RequestInit,
): Promise<ApiResponse<T>> {
	console.log(`[API] Fetching ${path}`);

	const url = new URL(ctx.request.url);
	let domain = url.hostname;
	if (domain === 'localhost') {
		domain = 'localhost:8787';
	}

	return ctx.locals.runtime.env.API.fetch(`https://${domain}/api${path}`, requestInit)
		.then((res) => res.json() as Promise<ApiResponse<T>>);
}

export type ApiResponse<T = unknown> = ApiResponseSuccess<T> | ApiResponseError;

interface ApiResponseSuccess<T = unknown> {
	success: true;
	data: T;
	pagination?: Pagination;
}

interface ApiResponseError {
	success: false;
	code: number;
	error: string;
}
