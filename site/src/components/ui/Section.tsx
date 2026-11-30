import clsx from 'clsx';
import type { PropsWithChildren, ReactNode } from 'react';

interface Props extends PropsWithChildren {
	id?: string;
	title: string;
	description?: ReactNode;
	actions?: ReactNode;
	className?: string;
}

// A titled panel for grouping related settings or content
export default function Section({ id, title, description, actions, className, children }: Props) {
	return <section id={id} className={clsx('scroll-mt-6 rounded-xl border border-line bg-surface', className)}>
		<header className='flex flex-wrap items-start justify-between gap-4 border-b border-line px-5 py-4'>
			<div>
				<h2 className='text-lg font-semibold text-fg'>{title}</h2>
				{description && <p className='mt-1 max-w-prose text-sm text-muted'>{description}</p>}
			</div>
			{actions}
		</header>

		<div className='px-5 py-5'>
			{children}
		</div>
	</section>;
}
