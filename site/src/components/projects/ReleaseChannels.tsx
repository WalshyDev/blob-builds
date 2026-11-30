import clsx from 'clsx';

interface Props {
	project: ProjectResponse;
	selected: string;
	defaultReleaseChannel: string;
	releaseChannels: string[];
}

function channelLink(project: ProjectResponse, channel: string) {
	return `/project/${encodeURIComponent(project.name)}/${encodeURIComponent(channel)}`;
}

// Plain links so switching channel works without JS, scrolls horizontally on small screens
export default function ReleaseChannels({ project, selected, defaultReleaseChannel, releaseChannels }: Props) {
	if (releaseChannels.length <= 1) return null;

	return <nav aria-label='Release channels' className='-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0'>
		<ul className='flex gap-1 border-b border-line'>
			{releaseChannels.map((channel) => {
				const current = channel === selected;

				return <li key={channel}>
					<a
						href={channelLink(project, channel)}
						aria-current={current ? 'page' : undefined}
						className={clsx(
							'-mb-px flex items-center gap-2 whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium',
							'focus-visible:outline focus-visible:outline-2 focus-visible:outline-slime',
							current ? 'border-amber text-fg' : 'border-transparent text-muted hover:border-line-strong hover:text-fg',
						)}
					>
						{channel}
						{channel === defaultReleaseChannel && <span className='text-xs font-normal text-muted'>default</span>}
					</a>
				</li>;
			})}
		</ul>
	</nav>;
}
