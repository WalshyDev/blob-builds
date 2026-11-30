import { getLatestBuild, getProject, getProjectBuilds } from '~/api/api';
import type { AstroGlobal } from 'astro';

export interface ProjectPageData {
	projectName: string;
	project: ProjectResponse | null;
	releaseChannel: string;
	defaultReleaseChannel: string;
	channelExists: boolean;
	builds: BuildResponse[];
	pagination: Pagination | undefined;
	latestBuild: BuildResponse | null;
}

// Loaded by the page rather than a component so the page can set a 404 status before rendering
export async function loadProjectPage(
	Astro: AstroGlobal,
	projectName: string,
	requestedReleaseChannel?: string,
): Promise<ProjectPageData> {
	const pageParam = parseInt(Astro.url.searchParams.get('page') ?? '1');
	const page = Number.isNaN(pageParam) || pageParam < 1 ? 1 : pageParam;

	const projectRes = await getProject(Astro, projectName);
	const project = projectRes.success ? projectRes.data : null;

	const defaultReleaseChannel = project?.defaultReleaseChannel?.name ?? project?.releaseChannels?.[0] ?? 'Dev';
	const releaseChannel = requestedReleaseChannel ?? defaultReleaseChannel;
	const channelExists = project?.releaseChannels?.includes(releaseChannel) ?? false;

	const data: ProjectPageData = {
		projectName,
		project,
		releaseChannel,
		defaultReleaseChannel,
		channelExists,
		builds: [],
		pagination: undefined,
		latestBuild: null,
	};

	if (project === null || !channelExists) {
		Astro.response.status = 404;
		return data;
	}

	const [buildsRes, latestRes] = await Promise.all([
		getProjectBuilds(Astro, project.name, releaseChannel, page),
		getLatestBuild(Astro, project.name, releaseChannel),
	]);

	if (buildsRes.success && buildsRes.data !== null) {
		data.builds = buildsRes.data[releaseChannel] ?? [];
		data.pagination = buildsRes.pagination;
	}

	if (latestRes.success) {
		data.latestBuild = latestRes.data;
	}

	return data;
}
