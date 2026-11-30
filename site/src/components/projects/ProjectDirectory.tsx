import { MagnifyingGlassIcon } from '@heroicons/react/20/solid';
import { useEffect, useMemo, useState } from 'react';
import { fieldClasses } from '~/components/html/Input';
import ProjectRow from '~/components/projects/ProjectRow';

interface Props {
	projects: ProjectResponse[];
}

function matches(project: ProjectResponse, query: string) {
	return project.name.toLowerCase().includes(query)
		|| (project.owner ?? '').toLowerCase().includes(query)
		|| project.description.toLowerCase().includes(query);
}

export default function ProjectDirectory({ projects }: Props) {
	const [query, setQuery] = useState('');
	const [hydrated, setHydrated] = useState(false);

	// Search only works with JS, so only show it once hydrated
	useEffect(() => setHydrated(true), []);

	const normalisedQuery = query.trim().toLowerCase();
	const filtered = useMemo(
		() => normalisedQuery === '' ? projects : projects.filter((project) => matches(project, normalisedQuery)),
		[projects, normalisedQuery],
	);

	return <div>
		<div className='mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between' hidden={!hydrated}>
			<div className='relative w-full sm:max-w-md'>
				<MagnifyingGlassIcon
					className='pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted'
					aria-hidden='true'
				/>
				<label htmlFor='project-search' className='sr-only'>Search projects</label>
				<input
					id='project-search'
					type='search'
					placeholder='Search by project, owner or description'
					autoComplete='off'
					value={query}
					onChange={(event) => setQuery(event.target.value)}
					className={`${fieldClasses} pl-9`}
				/>
			</div>

			<p className='text-sm text-muted' aria-live='polite'>
				{normalisedQuery === ''
					? `${projects.length} projects`
					: `${filtered.length} of ${projects.length} projects`}
			</p>
		</div>

		{filtered.length > 0
			? <ul className='divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface'>
				{filtered.map((project) => <ProjectRow key={project.name} project={project} />)}
			</ul>
			: <div className='rounded-xl border border-dashed border-line px-6 py-12 text-center'>
				<p className='text-fg'>No projects match &ldquo;{query.trim()}&rdquo;</p>
				<p className='mt-1 text-sm'>Try a shorter search, or search by the owner&apos;s name.</p>
			</div>}
	</div>;
}
