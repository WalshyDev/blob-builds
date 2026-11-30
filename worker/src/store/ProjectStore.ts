import { and, eq, getTableColumns, like, or, sql, SQL } from 'drizzle-orm';
import { alias } from 'drizzle-orm/sqlite-core';
import { projects, releaseChannels, users } from '~/store/schema';
import { getDb } from '~/utils/storage';
import type { InsertProject, Project, ReleaseChannel } from '~/store/schema';

export type ProjectList = SingleProjectList[];
type SingleProjectList = {
	name: string;
	owner: string;
	releaseChannels: string[];
};

export type ProjectListNew = SingleProjectListNew[];
export type SingleProjectListNew = {
	owner: string;
	releaseChannels: string[];
	defaultReleaseChannel: ReleaseChannel | null;
} & Omit<Project, 'defaultReleaseChannel'>;

const defaultChannel = alias(releaseChannels, 'default_channel');

class _ProjectStore {

	getProjectListByUser(): Promise<ProjectList | null> {
		return getDb()
			.select({
				name: sql<string>`${projects.name} AS project_name`,
				owner: sql<string>`${users.name} as owner_name`,
				releaseChannels: sql<string[]>`
					(SELECT json_group_array(name) FROM release_channels WHERE release_channels.project_id = projects.project_id)
				`.mapWith((channels: string) => JSON.parse(channels)),
			})
			.from(projects)
			.leftJoin(users, eq(users.userId, projects.userId))
			.all();
	}

	getProjects(): Promise<ProjectListNew> {
		return this.selectProjectList();
	}

	getProjectsByUser(userId: number): Promise<ProjectListNew> {
		return this.selectProjectList(eq(projects.userId, userId));
	}

	getProjectsWithSearchTerm(searchTerm: string): Promise<ProjectListNew> {
		// Wrap the search term in % to make it a wildcard search
		const wildcardSearchTerm = `%${searchTerm}%`;

		return this.selectProjectList(or(
			like(projects.name, wildcardSearchTerm),
			like(users.name, wildcardSearchTerm),
		));
	}

	// Projects with their owner, release channel names and default release channel in a single query.
	// This must not bind a parameter per project as D1 limits a query to 100 bound parameters.
	//
	// Drizzle maps D1 rows by column name, so joined columns which share a name with a projects column
	// (name, project_id) need a unique alias or they will overwrite each other.
	private async selectProjectList(filter?: SQL): Promise<ProjectListNew> {
		const rows = await getDb()
			.select({
				...getTableColumns(projects),
				owner: sql<string>`${users.name}`.as('owner_name'),
				releaseChannels: sql<string[]>`
					(SELECT json_group_array(name) FROM release_channels WHERE release_channels.project_id = projects.project_id)
				`.mapWith((channels: string) => JSON.parse(channels)),
				defaultChannelId: sql<number | null>`${defaultChannel.releaseChannelId}`.as('default_channel_id'),
				defaultChannelName: sql<string | null>`${defaultChannel.name}`.as('default_channel_name'),
				defaultChannelSupportedVersions: defaultChannel.supportedVersions,
				defaultChannelDependencies: defaultChannel.dependencies,
				defaultChannelFileNaming: defaultChannel.fileNaming,
			})
			.from(projects)
			.leftJoin(users, eq(users.userId, projects.userId))
			.leftJoin(defaultChannel, eq(defaultChannel.releaseChannelId, projects.defaultReleaseChannel))
			.where(filter)
			.orderBy(projects.projectId)
			.all();

		return rows.map(({
			defaultChannelId,
			defaultChannelName,
			defaultChannelSupportedVersions,
			defaultChannelDependencies,
			defaultChannelFileNaming,
			...project
		}) => {
			const hasDefaultChannel = defaultChannelId !== null && defaultChannelName !== null;

			return {
				...project,
				defaultReleaseChannel: hasDefaultChannel
					? {
						releaseChannelId: defaultChannelId,
						projectId: project.projectId,
						name: defaultChannelName,
						supportedVersions: defaultChannelSupportedVersions ?? '',
						dependencies: defaultChannelDependencies ?? [],
						fileNaming: defaultChannelFileNaming ?? '',
					}
					: null,
			};
		});
	}

	getProject(projectName: string, userId: number): Promise<Project | undefined> {
		return getDb()
			.select({
				...projects,
				releaseChannels: sql<string[]>`
					(SELECT json_group_array(name) FROM release_channels WHERE release_channels.project_id = projects.project_id)
				`.mapWith((channels: string) => JSON.parse(channels)),
			})
			.from(projects)
			.where(and(
				eq(projects.name, projectName),
				eq(projects.userId, userId),
			))
			.get();
	}

	getProjectByName(projectName: string): Promise<Project | undefined> {
		return getDb()
			.select({
				...getTableColumns(projects),
				owner: sql<string>`${users.name}`.as('owner_name'),
				releaseChannels: sql<string[]>`
					(SELECT json_group_array(name) FROM release_channels WHERE release_channels.project_id = projects.project_id)
				`.mapWith((channels: string) => JSON.parse(channels)),
			})
			.from(projects)
			.leftJoin(users, eq(users.userId, projects.userId))
			.where(eq(projects.name, projectName))
			.get();
	}

	getProjectByNameAndUser(projectName: string, userId: number): Promise<Project | undefined> {
		return getDb().select().from(projects)
			.where(and(
				eq(projects.name, projectName),
				eq(projects.userId, userId),
			))
			.get();
	}

	getProjectById(projectId: number): Promise<Project> {
		return getDb()
			.select()
			.from(projects)
			.where(eq(projects.projectId, projectId))
			.get();
	}

	// Insert a new project
	// Be sure to also make release channels for the project
	insertNewProject(project: InsertProject): Promise<Project> {
		return getDb().insert(projects)
			.values(project)
			.returning()
			.get();
	}

	updateProject(projectId: number, project: Partial<InsertProject>): Promise<Project> {
		return getDb()
			.update(projects)
			.set(project)
			.where(eq(projects.projectId, projectId))
			.returning()
			.get();
	}
}

const ProjectStore = new _ProjectStore();
export default ProjectStore;
