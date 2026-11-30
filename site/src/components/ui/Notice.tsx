import { CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/20/solid';
import clsx from 'clsx';
import type { PropsWithChildren } from 'react';

interface Props extends PropsWithChildren {
	tone: 'success' | 'error';
	className?: string;
}

export default function Notice({ tone, className, children }: Props) {
	const Icon = tone === 'success' ? CheckCircleIcon : ExclamationTriangleIcon;

	return <div
		role={tone === 'error' ? 'alert' : 'status'}
		className={clsx(
			'flex items-start gap-2 rounded-lg px-3 py-2 text-sm',
			tone === 'success' ? 'bg-slime/10 text-slime' : 'bg-danger/10 text-danger',
			className,
		)}
	>
		<Icon className='mt-0.5 h-4 w-4 shrink-0' aria-hidden='true' />
		<div>{children}</div>
	</div>;
}
