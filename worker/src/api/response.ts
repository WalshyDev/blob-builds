import { SingleProjectListNew } from '~/store/ProjectStore';
import { Project, ReleaseChannel } from '~/store/schema';

export function toProjectResponse(
	proj: Project | SingleProjectListNew,
	releaseChannel?: ReleaseChannel | null,
): ProjectResponse {
	let releaseChannelResponse: ReleaseChannelResponse | null = null;
	if (releaseChannel !== undefined && releaseChannel !== null && typeof releaseChannel === 'object') {
		releaseChannelResponse = toReleaseChannelResponse(releaseChannel);
	}

	return {
		owner: proj.owner,
		name: proj.name,
		description: proj.description,
		repoLink: proj.repoLink,
		wikiLink: proj.wikiLink,
		releaseChannels: proj.releaseChannels,
		defaultReleaseChannel: releaseChannelResponse,
	};
}

export function toReleaseChannelResponse(releaseChannel: ReleaseChannel): ReleaseChannelResponse {
	return {
		name: releaseChannel.name,
		supportedVersions: releaseChannel.supportedVersions,
		dependencies: releaseChannel.dependencies,
		fileNaming: releaseChannel.fileNaming,
	};
}
