import { ArrowDownTrayIcon } from '@heroicons/react/20/solid';
import clsx from 'clsx';
import ButtonLink from '~/components/html/ButtonLink';
import Badge from '~/components/ui/Badge';

interface Props {
	project: ProjectResponse;
}

export function latestDownloadUrl(project: ProjectResponse, releaseChannel: string) {
	return `/dl/${encodeURIComponent(project.name)}/${encodeURIComponent(releaseChannel)}/latest`;
}

export default function ProjectRow({ project }: Props) {
	const channel = project.defaultReleaseChannel;

	return <li className={clsx(
		'group relative flex flex-col gap-3 px-4 py-4 hover:bg-raised/60',
		'sm:flex-row sm:items-center sm:gap-6 sm:px-5',
	)}>
		<div className='min-w-0 flex-1'>
			<div className='flex flex-wrap items-baseline gap-x-2'>
				<a
					href={`/project/${encodeURIComponent(project.name)}`}
					className={clsx(
						'font-medium text-fg after:absolute after:inset-0',
						'focus-visible:outline-none group-focus-within:underline',
					)}
				>
					{project.name}
				</a>
				<span className='text-sm text-muted'>by {project.owner}</span>
			</div>
			<p className='mt-1 line-clamp-2 max-w-prose text-sm text-muted'>{project.description}</p>
		</div>

		{channel && <div className='relative flex items-center gap-3 sm:justify-end'>
			<div className='flex flex-wrap items-center gap-2 text-sm sm:flex-col sm:items-end sm:gap-1'>
				<Badge tone='channel'>{channel.name}</Badge>
				<span className='text-muted'>Supports {channel.supportedVersions}</span>
			</div>

			<ButtonLink
				href={latestDownloadUrl(project, channel.name)}
				style='secondary'
				size='sm'
				className='ml-auto sm:ml-0'
				aria-label={`Download the latest ${channel.name} build of ${project.name}`}
			>
				<ArrowDownTrayIcon className='h-4 w-4' aria-hidden='true' />
				Latest
			</ButtonLink>
		</div>}
	</li>;
}
