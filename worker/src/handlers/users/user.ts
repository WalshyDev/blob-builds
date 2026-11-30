import { success } from '~/api/api';
import { toProjectResponse } from '~/api/response';
import ProjectStore from '~/store/ProjectStore';
import { User } from '~/store/schema';
import { Ctx } from '~/types/hono';
import type { UserResponse } from '@/types/api/user';

// GET /api/users/@me
export async function getUser(ctx: Ctx) {
	return success('Success', toUserResponse(ctx.get('user')));
}

// GET /api/users/@me/projects
export async function getUserProjects(ctx: Ctx) {
	const projects = await ProjectStore.getProjectsByUser(ctx.get('userId'));

	return success('Success', projects.map((project) => toProjectResponse(project, project.defaultReleaseChannel)));
}

export function toUserResponse(user: User): UserResponse {
	return {
		name: user.name,
		oauthProvider: user.oauthProvider as OAuthProvider | null,
		oauthId: user.oauthId,
		apiToken: user.apiToken,
		flags: user.flags,
		betaFlags: user.betaFlags,
	};
}
