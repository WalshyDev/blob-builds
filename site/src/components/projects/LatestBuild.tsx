import { ArrowDownTrayIcon } from '@heroicons/react/20/solid';
import Dependency from '~/components/Dependency';
import ButtonLink from '~/components/html/ButtonLink';
import Badge from '~/components/ui/Badge';

interface Props {
	project: ProjectResponse;
	releaseChannel: string;
	build: BuildResponse | null;
}

export default function LatestBuild({ project, releaseChannel, build }: Props) {
	return <aside className='rounded-2xl border border-slime/30 bg-gradient-to-b from-slime/10 to-surface p-6'>
		<div className='flex items-center justify-between gap-4'>
			<h2 className='text-sm font-medium text-fg'>Latest build</h2>
			<Badge tone='channel'>{releaseChannel}</Badge>
		</div>

		{build === null
			? <p className='mt-4 text-sm'>
				Nothing has been uploaded to {releaseChannel} yet.
			</p>
			: <>
				<p className='mt-3 text-5xl font-semibold tracking-tight text-fg'>
					<span className='text-muted'>#</span>{build.buildId}
				</p>

				<dl className='mt-5 space-y-2 text-sm'>
					<div className='flex justify-between gap-4'>
						<dt>Minecraft</dt>
						<dd className='text-right text-fg'>{build.supportedVersions}</dd>
					</div>
					{build.commitHash && <div className='flex justify-between gap-4'>
						<dt>Commit</dt>
						<dd className='font-mono text-fg'>
							{build.commitLink
								? <a href={build.commitLink} className='hover:text-slime'>{build.commitHash.substring(0, 8)}</a>
								: build.commitHash.substring(0, 8)}
						</dd>
					</div>}
					{build.dependencies && build.dependencies.length > 0 && <div className='flex justify-between gap-4'>
						<dt>Requires</dt>
						<dd className='flex flex-wrap justify-end gap-x-3'>
							{build.dependencies.map((dependency) => <Dependency key={dependency} name={dependency} />)}
						</dd>
					</div>}
				</dl>

				<ButtonLink
					href={build.fileDownloadUrl}
					style='primary'
					size='lg'
					className='mt-6 w-full'
					aria-label={`Download ${project.name} ${releaseChannel} build ${build.buildId}`}
				>
					<ArrowDownTrayIcon className='h-5 w-5' aria-hidden='true' />
					Download
				</ButtonLink>
			</>}
	</aside>;
}
