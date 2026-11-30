import { applyD1Migrations, env } from 'cloudflare:test';
import { TestRequest } from 'tests/testutils/request';
import { createAuth, createProject, createUser } from 'tests/testutils/seed';
import { describe, test, expect, beforeEach } from 'vitest';
import * as errors from '~/api/errors';

describe('/api/users', () => {
	beforeEach(async () => {
		await applyD1Migrations(env.DB, env.MIGRATIONS);
	});

	describe('GET /@me/projects', () => {
		test('Only returns projects owned by the user', async () => {
			const user = await createUser(env);
			const otherUser = await createUser(env);
			const auth = await createAuth(user);

			const projectOne = await createProject(env, user);
			const projectTwo = await createProject(env, user, undefined, { name: 'Stable' });
			await createProject(env, otherUser);

			const res = await TestRequest.new('/api/users/@me/projects')
				.withAuth(auth, 'session')
				.run();
			res.expectStatus(200);
			res.expectSuccessful();

			const data = res.getData<ProjectResponse[]>();
			expect(data.map((project) => project.name)).toEqual([projectOne.name, projectTwo.name]);
			expect(data[1].owner).toBe(user.name);
			expect(data[1].defaultReleaseChannel?.name).toBe('Stable');
		});

		test('No projects returns an empty array', async () => {
			const user = await createUser(env);
			const auth = await createAuth(user);

			const res = await TestRequest.new('/api/users/@me/projects').withAuth(auth).run();
			res.expectStatus(200);
			expect(res.getData<ProjectResponse[]>()).toEqual([]);
		});

		test('Requires auth', async () => {
			const res = await TestRequest.new('/api/users/@me/projects').run();
			res.expectStatus(401);
			res.expectError(errors.NoAuthentication);
		});
	});
});
